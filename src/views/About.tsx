function About() {
  return (
    <div className="flex flex-1 min-w-0 min-h-0 bg-gray-600 p-4 overflow-y-auto">
      <div className="flex w-full max-w-4xl mx-auto flex-col gap-4">
        <section className="rounded-lg bg-gray-700 p-4">
          <h1 className="text-2xl font-bold text-purple-100">About PDF Connect</h1>
          <p className="mt-3 max-w-3xl leading-7 text-purple-100">
            PDF Connect is a privacy-focused desktop and web application for
            everyday PDF tasks. Merge documents or convert PDF pages to images
            quickly, without uploading your files to an external server.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <article className="rounded-lg bg-gray-700 p-4">
            <h2 className="text-lg font-bold text-purple-100">PDF merging</h2>
            <ul className="mt-3 text-purple-100">
              <li>• Add PDFs with the file picker or drag and drop.</li>
              <li>• Reorder documents to set the final page sequence.</li>
              <li>• Remove unwanted files before processing.</li>
              <li>• Preview the merged PDF before downloading it.</li>
            </ul>
          </article>

          <article className="rounded-lg bg-gray-700 p-4">
            <h2 className="text-lg font-bold text-purple-100">PDF to images</h2>
            <ul className="mt-3 text-purple-100">
              <li>• Convert one or more PDFs into PNG or JPG images.</li>
              <li>• Export every PDF page as a separate image.</li>
              <li>• Preview generated images in the app.</li>
              <li>• Download all output pages in one ZIP archive.</li>
            </ul>
          </article>
        </section>

        <article className="rounded-lg bg-gray-700 p-4">
          <h2 className="text-lg font-bold text-purple-100">Privacy and security</h2>
          <p className="mt-3 leading-7 text-purple-100">
            Documents are processed locally in the application. Your PDFs are
            not uploaded to external servers, so they remain on your device.
          </p>
        </article>

        <article className="rounded-lg bg-gray-700 p-4">
          <h2 className="text-lg font-bold text-purple-100">Author</h2>
          <p className="mt-3 text-purple-100">
            Created by <span className="font-semibold">Maciej Stępień</span>
          </p>
          <a
            href="https://github.com/Maciek104"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block rounded-md border border-purple-100 px-3 py-2 font-semibold text-purple-100 hover:bg-gray-600"
          >
            View GitHub profile
          </a>
        </article>
      </div>
    </div>
  );
}

export default About;