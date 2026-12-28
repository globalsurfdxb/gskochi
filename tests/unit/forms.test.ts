import { describe, expect, it } from "vitest";
import { readCv } from "@/lib/cv";
import { allowRequest, clientAddress } from "@/lib/rate-limit";
import { applicationSchema, contactSchema, CV_MAX_BYTES, cvSchema, fieldErrors } from "@/lib/schemas";
import * as files from "../files";

const contact = { name: "Test Visitor", email: "visitor@example.com", phone: "", topic: "sec", message: "Hello" };
const application = {
  role: "seo",
  name: "Test Applicant",
  email: "applicant@example.com",
  phone: "+91 90000 00000",
  location: "Kochi",
  experience: "3–5 years",
  notice: "30 days",
  portfolio: "",
  note: "",
  consent: "on",
};
const errorsFor = (schema: typeof contactSchema | typeof applicationSchema, data: object) => {
  const result = schema.safeParse(data);
  return result.success ? {} : fieldErrors(result.error);
};

describe("contact form", () => {
  it("accepts a complete message without a phone number", () => {
    expect(contactSchema.safeParse(contact).success).toBe(true);
  });
  it("reports every empty required field", () => {
    const errors = errorsFor(contactSchema, { ...contact, name: " ", email: "", message: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });
  it.each([
    ["email", "not-an-email"],
    ["phone", "call me"],
    ["phone", "123"],
    ["topic", "unknown"],
  ])("rejects a bad %s: %s", (field, value) => {
    expect(errorsFor(contactSchema, { ...contact, [field]: value })).toHaveProperty(field);
  });
  it("removes line breaks from the name, which is used in the email subject", () => {
    expect(contactSchema.parse({ ...contact, name: "A\r\nBcc: someone" }).name).toBe("A Bcc: someone");
  });
});

describe("career form", () => {
  it("accepts a complete application, including the future role", () => {
    expect(applicationSchema.safeParse(application).success).toBe(true);
    expect(applicationSchema.safeParse({ ...application, role: "future" }).success).toBe(true);
  });
  it("needs consent", () => {
    const { consent: _consent, ...rest } = application;
    void _consent;
    expect(errorsFor(applicationSchema, rest)).toHaveProperty("consent");
  });
  it.each(["https://example.com/me", "linkedin.com/in/someone", "www.example.com"])("accepts portfolio %s", (portfolio) => {
    expect(applicationSchema.safeParse({ ...application, portfolio }).success).toBe(true);
  });
  it.each([
    ["role", "ceo"],
    ["phone", ""],
    ["experience", "lots"],
    ["portfolio", "my website"],
    ["portfolio", "javascript:alert(1)"],
  ])("rejects a bad %s: %s", (field, value) => {
    expect(errorsFor(applicationSchema, { ...application, [field]: value })).toHaveProperty(field);
  });
});

describe("CV", () => {
  const file = (name: string, size: number) => new File([new Uint8Array(size)], name);
  it("checks presence, extension and size", () => {
    expect(cvSchema.safeParse(file("cv.pdf", CV_MAX_BYTES)).success).toBe(true);
    expect(cvSchema.safeParse(file("cv.pdf", CV_MAX_BYTES + 1)).success).toBe(false);
    expect(cvSchema.safeParse(file("cv.pdf", 0)).success).toBe(false);
    expect(cvSchema.safeParse(file("cv.exe", 10)).success).toBe(false);
    expect(cvSchema.safeParse(null).success).toBe(false);
  });
  it("accepts real PDF, DOC and DOCX contents", () => {
    expect(readCv("My CV.pdf", files.pdf)?.contentType).toBe("application/pdf");
    expect(readCv("cv.DOC", files.doc)?.filename).toBe("cv.doc");
    expect(readCv("cv.docx", files.docx)?.filename).toBe("cv.docx");
  });
  it.each([
    ["program named .pdf", "cv.pdf", files.exe],
    ["zip named .docx", "cv.docx", files.zip],
    ["spreadsheet named .doc", "cv.doc", files.xls],
    ["PDF named .docx", "cv.docx", files.pdf],
  ])("rejects a %s", (_, name, bytes) => {
    expect(readCv(name, bytes)).toBeNull();
  });
  it("makes the attachment name safe", () => {
    expect(readCv('../a"b\r\n.pdf', files.pdf)?.filename).toBe(".._a_b_.pdf");
  });
});

describe("rate limit", () => {
  it("blocks after the limit and allows again when the time has passed", () => {
    const now = 1_000_000_000;
    expect([1, 2, 3].map(() => allowRequest("a", 2, now))).toEqual([true, true, false]);
    expect(allowRequest("b", 2, now)).toBe(true);
    expect(allowRequest("a", 2, now + 10 * 60 * 1000 + 1)).toBe(true);
  });
  it("uses the address added by our proxy, not one the visitor sent", () => {
    expect(clientAddress(new Headers({ "x-forwarded-for": "1.1.1.1, 9.9.9.9" }))).toBe("9.9.9.9");
  });
});
