export function downloadZip(
  zip: Blob,
  filename = "converted-images.zip",
): void {
  const url = URL.createObjectURL(zip);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.append(link);

  try {
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
