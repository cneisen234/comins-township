import { contact } from "@/lib/contact";
import { door } from "@/lib/door";
import { rows, say, tellBusiness } from "@/lib/email";

export const POST = door("anyone", contact, async ({ values: { name, email, phone, message } }) => {
  await tellBusiness({
    kind: "contact_form",
    subject: `Message from ${name}`,
    // Pilot Light shows what stands between "Message:" and the line of one dash.
    parts: [rows([["Email", email], ["Phone", phone]]), say("Message:"), say(message), say("—"), say(`Answer this email to write back to ${name}.`)],
    replyTo: { email, name },
  });
});
