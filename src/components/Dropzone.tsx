import { useState } from "react";

import addIcon from "../assets/icons/add.svg";

type DropzoneProps = {
  onFilesSelected: (files: File[]) => void;
};

function Dropzone({ onFilesSelected }: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  function handleFiles(files: FileList | null) {
    if (!files) return;

    const selectedFiles = Array.from(files);
    const pdfFiles = selectedFiles.filter(
      (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf"),
    );

    if (pdfFiles.length > 0) {
      onFilesSelected(pdfFiles);
    }

    setError(
      pdfFiles.length < selectedFiles.length
        ? "Only PDF files are allowed."
        : "",
    );
  }

  return (
    <label
      htmlFor="pdf-upload"
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
      className={`
        flex
        flex-col
        gap-2
        items-center
        justify-center
        w-full
        min-h-32
        border-2
        border-dashed
        ${isDragging ? "border-purple-300 bg-gray-700" : "border-gray-800"}
        rounded-lg
        cursor-pointer
      `}
    >
      <input
        id="pdf-upload"
        type="file"
        accept="application/pdf,.pdf"
        multiple
        className="sr-only"
        onChange={(event) => {
          handleFiles(event.currentTarget.files);
          event.currentTarget.value = "";
        }}
      />
      <div className="
        flex
        items-center
        justify-center
        w-12
        h-12
        bg-gray-700
        text-purple-100
        font-semibold
        rounded-full
        hover:bg-gray-500
      ">
        <img src={addIcon} alt="add icon" className="w-6 h-6" />
      </div>

      <p className="
        text-purple-100
        text-xs
        px-4
        text-center
      ">
        Drag and drop PDF files here or click to select files...
      </p>
      {error && (
        <p className="text-xs text-red-300" role="alert">
          {error}
        </p>
      )}
    </label>
  );
}

export default Dropzone;