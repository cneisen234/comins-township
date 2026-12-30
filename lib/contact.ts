import { email, longText, optional, phone, text } from "@/lib/checks";

export const contact = {
  name: "contact",
  checks: {
    name: text("your name"),
    email: email("your email address"),
    phone: optional(phone("your phone number")),
    message: longText("your message"),
  },
};
