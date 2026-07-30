"use client";

import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc =
  new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();

type Props = {
  url: string;
};

export default function PdfViewer({ url }: Props) {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [width, setWidth] = useState(800);

  useEffect(() => {
    function updateWidth() {
      setWidth(Math.min(window.innerWidth - 40, 800));
    }

    updateWidth();

    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  function onLoadSuccess({
    numPages,
  }: {
    numPages: number;
  }) {
    setNumPages(numPages);
  }

  return (
    <div
      className="
      rounded-3xl
      border border-white/10
      bg-white/[0.05]
      p-5
      backdrop-blur-xl
      "
    >

      <div
        className="
        mb-5
        flex
        justify-between
        text-sm
        text-white/60
        "
      >

        <span>
          Page {pageNumber} of {numPages}
        </span>

        <div className="flex gap-3">

          <button
            disabled={pageNumber <= 1}
            onClick={() =>
              setPageNumber((p) => p - 1)
            }
            className="
            rounded-lg
            border
            border-white/10
            px-3
            py-1
            disabled:opacity-40
            "
          >
            Previous
          </button>

          <button
            disabled={pageNumber >= numPages}
            onClick={() =>
              setPageNumber((p) => p + 1)
            }
            className="
            rounded-lg
            border
            border-white/10
            px-3
            py-1
            disabled:opacity-40
            "
          >
            Next
          </button>

        </div>

      </div>


      <div className="flex justify-center overflow-auto">

        <Document
          file={url}
          onLoadSuccess={onLoadSuccess}
        >

          <Page
            pageNumber={pageNumber}
            width={width}
          />

        </Document>

      </div>

    </div>
  );
}