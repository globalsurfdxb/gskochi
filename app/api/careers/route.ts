import { applicationRoles, futureRole } from "@/content/jobs";
import { readCv } from "@/lib/cv";
import { formHandler } from "@/lib/form-handler";
import { applicationSchema, CV_MAX_BYTES, cvSchema } from "@/lib/schemas";

export const POST = formHandler({
  name: "careers",
  // The CV plus room for the other fields.
  maxBytes: CV_MAX_BYTES + 200 * 1024,
  schema: applicationSchema,
  build: async (data, form) => {
    const file = cvSchema.safeParse(form.get("cv"));
    if (!file.success) return { errors: { cv: file.error.issues[0]?.message ?? "Add your CV to apply." } };
    // The CV stays in memory and goes out with the email. It is never saved.
    const attachment = readCv(file.data.name, Buffer.from(await file.data.arrayBuffer()));
    if (!attachment) return { errors: { cv: "Choose a PDF, DOC or DOCX file." } };

    const role = applicationRoles.find(({ id }) => id === data.role) ?? futureRole;
    const rows = [
      ["Role", role.title],
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Location", data.location],
      ["Experience", data.experience],
      ["Notice period", data.notice],
      ["Portfolio", data.portfolio],
    ];
    const details = rows.filter(([, value]) => value).map((row) => row.join(": "));
    return {
      to: role.email,
      replyTo: data.email,
      subject: `Application: ${role.title} - ${data.name}`,
      text: details.join("\n") + (data.note ? `\n\n${data.note}` : ""),
      attachment,
    };
  },
});
