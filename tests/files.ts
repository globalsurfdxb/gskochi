/** Small stand-in files with the real signatures of each type. */
export const pdf = Buffer.from("%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n");
export const docx = Buffer.from("PK\x03\x04....[Content_Types].xml....word/document.xml", "latin1");
export const zip = Buffer.from("PK\x03\x04....photos/one.jpg", "latin1");
const ole = Buffer.from("d0cf11e0a1b11ae1", "hex");
export const doc = Buffer.concat([ole, Buffer.alloc(64), Buffer.from("WordDocument", "utf16le")]);
export const xls = Buffer.concat([ole, Buffer.alloc(64), Buffer.from("Workbook", "utf16le")]);
export const exe = Buffer.from("MZ\x90\x00 this is a program", "latin1");
