import { useEffect, useRef, useState } from "react";

import Dropzone from "../components/Dropzone";
import Documents, { type UploadedDocument } from "../components/Documents";
import Preview from "../components/Preview";
import { createPdfObjectUrl } from "../scripts/pdfPreview";

function Merger() {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const nextDocumentId = useRef(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function invalidateGeneratedPdf() {
    setPreviewUrl(null);
    setGenerateError(null);
  }

  function addDocuments(files: File[]) {
    if (files.length === 0) return;
    invalidateGeneratedPdf();
    const newDocuments = files.map((file) => ({
      id: nextDocumentId.current++,
      file,
    }));
    setDocuments((currentDocuments) => [...currentDocuments, ...newDocuments]);
  }

  function removeDocument(indexToRemove: number) {
    invalidateGeneratedPdf();
    setDocuments((currentDocuments) =>
      currentDocuments.filter((_, index) => index !== indexToRemove),
    );
  }

  function moveDocument(fromIndex: number, toIndex: number) {
    if (fromIndex !== toIndex) invalidateGeneratedPdf();
    setDocuments((currentDocuments) => {
      if (
        fromIndex === toIndex ||
        fromIndex < 0 ||
        fromIndex >= currentDocuments.length ||
        toIndex < 0 ||
        toIndex >= currentDocuments.length
      ) {
        return currentDocuments;
      }

      const reorderedDocuments = [...currentDocuments];
      const [movedDocument] = reorderedDocuments.splice(fromIndex, 1);
      reorderedDocuments.splice(toIndex, 0, movedDocument);
      return reorderedDocuments;
    });
  }

  async function handleGenerate() {
    setIsGenerating(true);
    setGenerateError(null);

    try {
      const { combinePdfs } = await import("../scripts/combaine");
      const pdf = await combinePdfs(documents);
      const url = createPdfObjectUrl(pdf);
      setPreviewUrl(url);
    } catch (error) {
      setGenerateError(
        error instanceof Error ? error.message : "Failed to generate the PDF.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="flex flex-row gap-4 flex-1 min-w-0 min-h-0 bg-gray-600 p-4">
        <div className="flex flex-col gap-4 flex-1 min-w-0 min-h-0 bg-gray-600">
            <Dropzone onFilesSelected={addDocuments} />
            <Documents
              documents={documents}
              onRemoveDocument={removeDocument}
              onMoveDocument={moveDocument}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              generateError={generateError}
            />
        </div>

        <div className="flex flex-col gap-4 flex-3 min-w-0 min-h-0 bg-gray-600">
            <Preview pdfUrl={previewUrl} />
        </div>
    </div>
  );
}

export default Merger;