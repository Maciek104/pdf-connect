import { GlobalWorkerOptions, getDocument } from "pdfjs-dist";
import pdfRendererUrl from "pdfjs-dist/build/pdf.renderer.min.mjs?url";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import type { ImageFormat } from "../components/Configuration";

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
GlobalWorkerOptions.rendererSrc = pdfRendererUrl;

type PdfDocument = {
  file: File;
};

export type ConvertedPreviewImage = {
  name: string;
  blob: Blob;
};

export type PdfConversionResult = {
  zip: Blob;
  previews: ConvertedPreviewImage[];
};

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error(`Could not encode a PDF page as ${mimeType}.`));
        }
      },
      mimeType,
      quality,
    );
  });
}

export async function convertPdfsToZip(
  documents: readonly PdfDocument[],
  format: ImageFormat,
): Promise<PdfConversionResult> {
  if (documents.length === 0) {
    throw new Error("Add at least one PDF before downloading images.");
  }

  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  const previews: ConvertedPreviewImage[] = [];
  const mimeType = format === "png" ? "image/png" : "image/jpeg";

  for (const [documentIndex, { file }] of documents.entries()) {
    const loadingTask = getDocument({ data: await file.arrayBuffer() });

    try {
      const pdf = await loadingTask.promise;
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        try {
          await page.render({ canvas, viewport }).promise;
          const image = await canvasToBlob(
            canvas,
            mimeType,
            format === "jpg" ? 0.92 : undefined,
          );
          const documentFolder = `document-${String(documentIndex + 1).padStart(2, "0")}`;
          const pageFile = `page-${String(pageNumber).padStart(3, "0")}.${format}`;
          zip.file(`${documentFolder}/${pageFile}`, image);
          previews.push({ name: `${file.name} - Page ${pageNumber}`, blob: image });
        } finally {
          page.cleanup();
          canvas.width = 0;
          canvas.height = 0;
        }
      }
    } finally {
      await loadingTask.destroy();
    }
  }

  return {
    zip: await zip.generateAsync({ type: "blob", mimeType: "application/zip" }),
    previews,
  };
}