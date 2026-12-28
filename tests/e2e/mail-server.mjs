// Stand-in for the email provider. Keeps messages in memory; no real email is sent.
// GET /?from=<address> lists messages with that reply-to. Senders starting with "fail" are refused.
import { createServer } from "node:http";

const messages = [];

createServer((request, response) => {
  if (request.method === "GET") {
    const from = new URL(request.url, "http://localhost").searchParams.get("from");
    response.end(JSON.stringify(messages.filter((message) => message.reply_to === from)));
    return;
  }
  const parts = [];
  request.on("data", (part) => parts.push(part));
  request.on("end", () => {
    const message = JSON.parse(Buffer.concat(parts).toString());
    if (message.reply_to.startsWith("fail")) response.statusCode = 500;
    else messages.push(message);
    response.end("{}");
  });
}).listen(4301);
