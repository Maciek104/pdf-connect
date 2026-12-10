export function createPdfObjectUrl(pdfBytes: Uint8Array): string {
  const pdfBuffer = new ArrayBuffer(pdfBytes.byteLength);
  new Uint8Array(pdfBuffer).set(pdfBytes);
  const blob = new Blob([pdfBuffer], { type: "application/pdf" });
  return URL.createObjectURL(blob);
}