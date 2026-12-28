import "server-only";

export type Email = {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  attachment?: { filename: string; contentType: string; content: Buffer };
};

type Provider = (email: Email) => Promise<void>;

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

const resend: Provider = async ({ to, replyTo, subject, text, attachment }) => {
  // RESEND_API_URL is only for tests, which point it at a local stand-in.
  const response = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${required("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: required("EMAIL_FROM"),
      to: [to],
      reply_to: replyTo,
      subject,
      text,
      attachments: attachment && [
        {
          filename: attachment.filename,
          content_type: attachment.contentType,
          content: attachment.content.toString("base64"),
        },
      ],
    }),
    signal: AbortSignal.timeout(25_000),
  });
  // The response body may repeat personal details, so only the status is reported.
  if (!response.ok) throw new Error(`Email provider answered ${response.status}`);
};

const providers: Record<string, Provider> = { resend };

export async function sendEmail(email: Email) {
  const name = process.env.EMAIL_PROVIDER || "resend";
  const provider = providers[name];
  if (!provider) throw new Error(`Unknown EMAIL_PROVIDER "${name}"`);
  await provider(email);
}
