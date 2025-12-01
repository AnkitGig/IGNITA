declare module "pdfjs-dist/build/pdf" {
  import pdfjs from "pdfjs-dist";
  export = pdfjs;
}

declare module "pdfjs-dist/build/pdf.worker.entry" {
  const workerSrc: string;
  export default workerSrc;
}
