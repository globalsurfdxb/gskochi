import { topics } from "@/content/site";
import { formHandler } from "@/lib/form-handler";
import { contactSchema } from "@/lib/schemas";

export const POST = formHandler({
  name: "contact",
  maxBytes: 100 * 1024,
  schema: contactSchema,
  build: async ({ name, email, phone, topic, message }) => {
    const { label, email: to } = topics.find(({ id }) => id === topic) ?? topics[0];
    return {
      to,
      replyTo: email,
      subject: `${label} - ${name}`,
      text: [message, "", name, email, phone].join("\n").trim(),
    };
  },
});
