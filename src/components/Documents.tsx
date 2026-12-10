import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import buildIcon from "../assets/icons/build.svg";
import pdfIcon from "../assets/icons/draft.svg";
import deleteIcon from "../assets/icons/delete.svg";
import dragIcon from "../assets/icons/drag_indicator.svg";

export type UploadedDocument = {
  id: number;
  file: File;
};

type DocumentsProps = {
  documents: UploadedDocument[];
  onRemoveDocument: (index: number) => void;
  onMoveDocument: (fromIndex: number, toIndex: number) => void;
  onGenerate?: () => void;
  isGenerating?: boolean;
  generateError?: string | null;
};

type DocumentDragState = {
  documentId: number;
  pointerId: number;
  startY: number;
  currentY: number;
  pointerOffsetY: number;
  itemHeight: number;
  fromIndex: number;
  toIndex: number;
};

function formatFileSize(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function Documents({
  documents,
  onRemoveDocument,
  onMoveDocument,
  onGenerate,
  isGenerating = false,
  generateError = null,
}: DocumentsProps) {
  const rowRefs = useRef(new Map<number, HTMLLIElement>());
  const dragStateRef = useRef<DocumentDragState | null>(null);
  const [dragState, setDragState] = useState<DocumentDragState | null>(null);
  const [isCommittingMove, setIsCommittingMove] = useState(false);

  function startDrag(
    event: ReactPointerEvent<HTMLImageElement>,
    document: UploadedDocument,
    index: number,
  ) {
    if (event.button !== 0) return;
    const row = rowRefs.current.get(document.id);
    if (!row) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const bounds = row.getBoundingClientRect();
    const nextDragState: DocumentDragState = {
      documentId: document.id,
      pointerId: event.pointerId,
      startY: event.clientY,
      currentY: event.clientY,
      pointerOffsetY: event.clientY - bounds.top,
      itemHeight: bounds.height,
      fromIndex: index,
      toIndex: index,
    };
    dragStateRef.current = nextDragState;
    setDragState(nextDragState);
  }

  function moveDrag(event: ReactPointerEvent<HTMLImageElement>) {
    const currentDrag = dragStateRef.current;
    if (!currentDrag || currentDrag.pointerId !== event.pointerId) return;

    event.preventDefault();
    const draggedCenterY =
      event.clientY - currentDrag.pointerOffsetY + currentDrag.itemHeight / 2;
    let toIndex = 0;

    for (const document of documents) {
      if (document.id === currentDrag.documentId) continue;
      const row = rowRefs.current.get(document.id);
      if (!row) continue;

      const bounds = row.getBoundingClientRect();
      if (draggedCenterY > bounds.top + bounds.height / 2) {
        toIndex += 1;
      }
    }

    const nextDragState = {
      ...currentDrag,
      currentY: event.clientY,
      toIndex,
    };
    dragStateRef.current = nextDragState;
    setDragState(nextDragState);
  }

  function finishDrag(
    event: ReactPointerEvent<HTMLImageElement>,
    shouldCommit: boolean,
  ) {
    const currentDrag = dragStateRef.current;
    if (!currentDrag || currentDrag.pointerId !== event.pointerId) return;

    if (shouldCommit && currentDrag.fromIndex !== currentDrag.toIndex) {
      setIsCommittingMove(true);
      onMoveDocument(currentDrag.fromIndex, currentDrag.toIndex);
      requestAnimationFrame(() => setIsCommittingMove(false));
    }

    dragStateRef.current = null;
    setDragState(null);
  }

  return (
    <div className="flex flex-col flex-1 min-w-0 min-h-0 bg-gray-700 rounded-lg">
      <h2 className="mb-2 shrink-0 text-sm font-semibold text-purple-100 m-2">
        Documents ({documents.length})
      </h2>
      <div className="flex flex-1 min-h-0 flex-col overflow-hidden">
        {documents.length === 0 ? (
          <p className="text-xs text-gray-300 mx-2">
            Uploaded PDF files will appear here.
          </p>
        ) : (
          <ul className="documents-scroll flex flex-1 min-h-0 flex-col overflow-y-auto">
            {documents.map((document, index) => (
              <li
                key={document.id}
                ref={(row) => {
                  if (row) rowRefs.current.set(document.id, row);
                  else rowRefs.current.delete(document.id);
                }}
                className={`document-list-item flex min-w-0 items-center gap-2 border-b border-purple-100 p-1 hover:bg-gray-600 ${
                  dragState?.documentId === document.id
                    ? "document-dragging"
                    : ""
                }`}
                style={{
                  position: "relative",
                  zIndex: dragState?.documentId === document.id ? 1 : undefined,
                  transform: dragState
                    ? dragState.documentId === document.id
                      ? `translateY(${dragState.currentY - dragState.startY}px)`
                      : index > dragState.fromIndex && index <= dragState.toIndex
                        ? `translateY(-${dragState.itemHeight}px)`
                        : index >= dragState.toIndex &&
                            index < dragState.fromIndex
                          ? `translateY(${dragState.itemHeight}px)`
                          : undefined
                    : undefined,
                  transition: isCommittingMove
                    ? "none"
                    : dragState?.documentId === document.id
                      ? "none"
                      : undefined,
                }}
              >
                <img src={pdfIcon} alt="" className="w-6 h-6 shrink-0" />
                <div className="flex flex-col min-w-0 flex-1">
                  <span
                    className="truncate text-sm text-purple-100 font-semibold"
                    title={document.file.name}
                  >
                    {document.file.name}
                  </span>
                  <span className="text-xs text-gray-300">
                    {formatFileSize(document.file.size)}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${document.file.name}`}
                  title="Remove document"
                  onClick={() => onRemoveDocument(index)}
                  className="shrink-0 rounded p-1 hover:bg-gray-500"
                >
                  <img src={deleteIcon} alt="" className="w-4 h-4" />
                </button>
                <img
                  src={dragIcon}
                  alt={`Drag ${document.file.name} to reorder`}
                  title="Drag to reorder"
                  draggable={false}
                  onPointerDown={(event) =>
                    startDrag(event, document, index)
                  }
                  onPointerMove={moveDrag}
                  onPointerUp={(event) => finishDrag(event, true)}
                  onPointerCancel={(event) => finishDrag(event, false)}
                  className="document-drag-handle w-4 h-4 shrink-0 cursor-grab active:cursor-grabbing"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
      {onGenerate && generateError && (
        <p className="mx-4 mt-2 text-xs text-red-300" role="alert">
          {generateError}
        </p>
      )}
      {onGenerate && (
        <button
          type="button"
          onClick={onGenerate}
          disabled={documents.length === 0 || isGenerating}
          aria-busy={isGenerating}
          className="
            flex
            items-center
            gap-2
            justify-center
            h-10
            mx-4
            mb-4
            mt-4
            bg-linear-to-r from-purple-900 to-purple-800
            text-purple-100
            rounded-lg
            font-semibold
            hover:bg-linear-to-r hover:from-purple-800 hover:to-purple-700
            disabled:cursor-not-allowed
            disabled:opacity-50
      "
        >
          <img src={buildIcon} alt="build icon" className="w-5 h-5" />
          {isGenerating ? "GENERATING..." : "GENERATE PDF"}
        </button>
      )}
    </div>
  );
}

export default Documents;