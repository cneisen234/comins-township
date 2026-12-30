import { ENTRIES, contest } from "@/lib/contest";
import { door } from "@/lib/door";
import { rows, tellBusiness } from "@/lib/email";

/** Gives back the address that goes on the map. */
export const POST = door("anyone", contest, async ({ values: { entry, name, street, phone } }) => {
  await tellBusiness({
    kind: "other",
    subject: `Lighting contest: ${name}`,
    parts: [rows([["For", ENTRIES[entry]], ["Address", street], ["Phone", phone]])],
  });
  return { street };
});
