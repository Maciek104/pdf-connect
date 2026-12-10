export type PreviewImage = {
  name: string;
  url: string;
};

type ConverterPreviewProps = {
  images: readonly PreviewImage[];
  hasDocuments: boolean;
  isGenerating: boolean;
};

function ConverterPreview({
  images,
  hasDocuments,
  isGenerating,
}: ConverterPreviewProps) {
  const emptyMessage = isGenerating
    ? "Generating image previews..."
    : hasDocuments
      ? "Select an output format and generate images to see the preview."
      : "Add a PDF to see the converted page previews.";

  return (
    <section
      aria-label="Image preview"
      className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg bg-gray-700"
    >
      <h2 className="shrink-0 p-4 text-sm font-semibold text-purple-100">
        Preview
      </h2>
      {images.length > 0 ? (
        <div className="documents-scroll grid min-h-0 grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] content-start gap-4 overflow-y-auto p-4 pt-0">
          {images.map((image) => (
            <figure
              key={image.url}
              className="flex min-w-0 flex-col gap-2 rounded-lg bg-gray-600 p-3"
            >
              <img
                src={image.url}
                alt={image.name}
                className="h-64 w-full rounded bg-white object-contain"
              />
              <figcaption className="truncate text-sm text-purple-100">
                {image.name}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 items-center justify-center p-6 text-center">
          <p className="text-sm text-gray-300">{emptyMessage}</p>
        </div>
      )}
    </section>
  );
}

export default ConverterPreview;
