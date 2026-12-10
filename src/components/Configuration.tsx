export type ImageFormat = "jpg" | "png";

type ConverterConfigurationProps = {
  format: ImageFormat;
  onFormatChange: (format: ImageFormat) => void;
  onGenerateImages: () => void;
  onDownloadImages: () => void;
  disabled: boolean;
  canDownload: boolean;
  isGenerating: boolean;
  error: string | null;
};

function ConverterConfiguration({
  format,
  onFormatChange,
  onGenerateImages,
  onDownloadImages,
  disabled,
  canDownload,
  isGenerating,
  error,
}: ConverterConfigurationProps) {
  return (
    <section className="flex flex-col gap-2 rounded-lg bg-gray-700 p-2">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-semibold text-purple-100">
          Output format
        </legend>
        {(["png", "jpg"] as const).map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-600 p-2 text-purple-100 hover:bg-gray-500"
          >
            <input
              type="radio"
              name="image-format"
              value={option}
              checked={format === option}
              onChange={() => onFormatChange(option)}
              className="accent-purple-500"
            />
            <span>{option.toUpperCase()}</span>
          </label>
        ))}
      </fieldset>
      {error && (
        <p className="text-sm text-red-300" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={onGenerateImages}
        disabled={disabled || isGenerating}
        aria-busy={isGenerating}
        className="w-full rounded-lg bg-linear-to-r from-purple-900 to-purple-800 p-2 font-semibold text-purple-100 hover:from-purple-800 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isGenerating ? "GENERATING IMAGES..." : "GENERATE"}
      </button>
      <button
        type="button"
        onClick={onDownloadImages}
        disabled={!canDownload || isGenerating}
        className="w-full rounded-lg bg-gray-600 p-2 font-semibold text-purple-100 hover:bg-gray-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        DOWNLOAD
      </button>
    </section>
  );
}

export default ConverterConfiguration;
