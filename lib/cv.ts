const types = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

type CvType = keyof typeof types;

/** Reads the real file type from its contents. Returns null if it is not a PDF or Word document. */
export function detectCvType(bytes: Buffer): CvType | null {
  if (bytes.subarray(0, 1024).includes("%PDF-")) return "pdf";
  // Old Office files share one container, so look for the Word stream name inside it.
  if (bytes.subarray(0, 8).equals(Buffer.from("d0cf11e0a1b11ae1", "hex")))
    return bytes.includes(Buffer.from("WordDocument", "utf16le")) ? "doc" : null;
  // DOCX is a ZIP that holds a word/ folder.
  if (bytes.subarray(0, 4).equals(Buffer.from("PK\x03\x04", "latin1")))
    return bytes.includes("[Content_Types].xml") && bytes.includes("word/document") ? "docx" : null;
  return null;
}

/** Checks contents against the file name. Returns a safe attachment, or null if they do not match. */
export function readCv(name: string, bytes: Buffer) {
  const type = detectCvType(bytes);
  if (!type || !name.toLowerCase().endsWith(`.${type}`)) return null;
  const base = name
    .slice(0, -(type.length + 1))
    .replace(/[^\p{L}\p{N} ._-]+/gu, "_")
    .slice(0, 80);
  return { filename: `${base || "cv"}.${type}`, contentType: types[type], content: bytes };
}
