"use client";

import { TextBox } from "@/components/boxes";
import { Form, FormFoot, useForm } from "@/components/form";
import { Thanks } from "@/components/thanks";
import { contact } from "@/lib/contact";

export function ContactForm() {
  const form = useForm(contact);
  if (form.done) {
    return (
      <Thanks title="Your message is sent" again="Send another" onAgain={form.again}>
        <p>Thank you for writing.</p>
      </Thanks>
    );
  }
  return (
    <Form form={form}>
      <div className="grid gap-3">
        <TextBox box={form.box("name")} label="Name" fills="name" />
        <TextBox box={form.box("email")} label="Email" />
        <TextBox box={form.box("phone")} label="Phone" />
        <TextBox box={form.box("message")} label="Message" />
        <FormFoot form={form} sending="Sending…">
          Send message
        </FormFoot>
      </div>
    </Form>
  );
}
