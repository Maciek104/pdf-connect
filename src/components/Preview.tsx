type PreviewProps = {
  pdfUrl: string | null;
};

function Preview({ pdfUrl }: PreviewProps) {
  return (
    <div className="flex flex-1 min-h-0 w-full overflow-hidden rounded-lg bg-gray-700">
      {pdfUrl ? (
        <iframe
          title="Combined PDF preview"
          src={pdfUrl}
          className="h-full w-full border-0 bg-white"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-center">
          <p className="text-sm text-gray-300">
            Generate a PDF to see the preview here.
          </p>
        </div>
      )}
    </div>
  );
}

export default Preview;