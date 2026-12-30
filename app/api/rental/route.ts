import { dayText, timeText } from "@/lib/dates";
import { door } from "@/lib/door";
import { rows, say, tellBusiness } from "@/lib/email";
import { price } from "@/lib/format";
import { RENTERS, rental } from "@/lib/rental";

/** Gives back the day they asked for, in words. */
export const POST = door("anyone", rental, async ({ values: { renter, day, event, earlySetup, opens, name, phone, email, message } }) => {
  const when = dayText(day);
  const { what, cents } = RENTERS[renter];
  await tellBusiness({
    kind: "other",
    subject: `Hall rental request for ${when}`,
    parts: [
      rows([
        ["For", event],
        ["Renter", `${what}, ${price(cents)}`],
        ["Early set-up", earlySetup ? "Yes, for a half-day fee" : null],
        ["Open the hall at", opens && timeText(opens)],
        ["Name", name],
        ["Phone", phone],
        ["Email", email],
        ["Message", message],
      ]),
      say(`Answer this email to write back to ${name}.`),
    ],
    replyTo: { email, name },
  });
  return { when };
});
