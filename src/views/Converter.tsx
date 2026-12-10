import { useEffect, useRef, useState } from "react";

import Dropzone from "../components/Dropzone";
import Documents, { type UploadedDocument } from "../components/Documents";
import ConverterPreview, {
  type PreviewImage,
} from "../components/ConverterPreview";
import ConverterConfiguration, {
  type ImageFormat,
} from "../components/Configuration";
import { downloadZip } from "../scripts/download";

function Converter() {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const nextDocumentId = useRef(0);
  const [imageFormat, setImageFormat] = useState<ImageFormat>("png");
  const [generatedOutput, setGeneratedOutput] = useState<{
    zip: Blob;
    previews: PreviewImage[];
  } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const conversionVersion = useRef(0);

  useEffect(
    () => () => {
      generatedOutput?.previews.forEach(({ url }) => URL.revokeObjectURL(url));
    },
    [generatedOutput],
  );

  function invalidateGeneratedOutput() {
    conversionVersion.current += 1;
    setGeneratedOutput(null);
    setDownloadError(null);
  }

  function addDocuments(files: File[]) {
    if (files.length === 0) return;
    invalidateGeneratedOutput();
    const newDocuments = files.map((file) => ({
      id: nextDocumentId.current++,
      file,
    }));
    setDocuments((currentDocuments) => [...currentDocuments, ...newDocuments]);
  }

  function removeDocument(indexToRemove: number) {
    invalidateGeneratedOutput();
    setDocuments((currentDocuments) =>
      currentDocuments.filter((_, index) => index !== indexToRemove),
    );
  }

  function moveDocument(fromIndex: number, toIndex: number) {
    if (fromIndex !== toIndex) invalidateGeneratedOutput();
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

  async function handleGenerateImages() {
    const generationVersion = conversionVersion.current;
    const documentsToConvert = documents;
    const formatToGenerate = imageFormat;
    setIsGenerating(true);
    setGeneratedOutput(null);
    setDownloadError(null);

    try {
      const { convertPdfsToZip } = await import("../scripts/convert");
      const { zip, previews } = await convertPdfsToZip(
        documentsToConvert,
        formatToGenerate,
      );
      if (generationVersion === conversionVersion.current) {
        setGeneratedOutput({
          zip,
          previews: previews.map(({ name, blob }) => ({
            name,
            url: URL.createObjectURL(blob),
          })),
        });
      }
    } catch (error) {
      if (generationVersion === conversionVersion.current) {
        setDownloadError(
          error instanceof Error
            ? error.message
            : "Failed to convert PDFs and create the image archive.",
        );
      }
    } finally {
      setIsGenerating(false);
    }
  }

  function handleDownloadImages() {
    if (generatedOutput) {
      downloadZip(generatedOutput.zip, `pdf-images-${imageFormat}.zip`);
    }
  }

  return (
    <div className="flex flex-row flex-1 min-w-0 min-h-0 gap-4 bg-gray-600 p-4">
      <div className="flex flex-1 min-w-0 min-h-0 flex-col gap-4">
        <Dropzone onFilesSelected={addDocuments} />
        <Documents
          documents={documents}
          onRemoveDocument={removeDocument}
          onMoveDocument={moveDocument}
        />
      </div>
      <div className="flex flex-3 min-w-0 min-h-0 flex-col gap-4">
        <ConverterPreview
          images={generatedOutput?.previews ?? []}
          hasDocuments={documents.length > 0}
          isGenerating={isGenerating}
        />
        <ConverterConfiguration
          format={imageFormat}
          onFormatChange={(format) => {
            if (format !== imageFormat) invalidateGeneratedOutput();
            setImageFormat(format);
          }}
          onGenerateImages={handleGenerateImages}
          onDownloadImages={handleDownloadImages}
          disabled={documents.length === 0}
          canDownload={generatedOutput !== null}
          isGenerating={isGenerating}
          error={downloadError}
        />
      </div>
    </div>
  );
}

export default Converter;