import { PDFDocument } from "pdf-lib";

type PdfDocument = {
  file: File;
};

export async function combinePdfs(
  documents: readonly PdfDocument[],
): Promise<Uint8Array> {
  if (documents.length === 0) {
    throw new Error("Cannot combine PDFs: no documents were provided.");
  }

  const combinedPdf = await PDFDocument.create();

  for (const { file } of documents) {
    const sourcePdf = await PDFDocument.load(await file.arrayBuffer());
    const pages = await combinedPdf.copyPages(
      sourcePdf,
      sourcePdf.getPageIndices(),
    );

    for (const page of pages) {
      combinedPdf.addPage(page);
    }
  }

  return combinedPdf.save();
}