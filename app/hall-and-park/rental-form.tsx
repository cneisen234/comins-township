"use client";

import { ChoiceBox, SwitchBox, TextBox, WhenBox } from "@/components/boxes";
import { Form, FormFoot, useForm } from "@/components/form";
import { Thanks } from "@/components/thanks";
import { timeText } from "@/lib/dates";
import { HALL_OPENS, rental } from "@/lib/rental";

export function RentalForm() {
  const form = useForm<typeof rental.checks, { when: string }>(rental);
  if (form.done) {
    return (
      <Thanks title="Your request is sent" again="Ask for another day" onAgain={form.again}>
        <p>You asked for {form.done.data.when}. The clerk will let you know if the hall is free that day.</p>
      </Thanks>
    );
  }
  return (
    <Form form={form}>
      <div className="grid gap-3">
        <ChoiceBox box={form.box("renter")} label="Who’s renting" />
        <WhenBox box={form.box("day")} label="Day" />
        <TextBox box={form.box("event")} label="What it’s for" />
        <SwitchBox box={form.box("earlySetup")} label="Set up before that day, for a half-day fee" />
        <WhenBox box={form.box("opens")} label={`Open the hall before ${timeText(HALL_OPENS)}`} />
        <TextBox box={form.box("name")} label="Your name" fills="name" />
        <TextBox box={form.box("phone")} label="Phone" />
        <TextBox box={form.box("email")} label="Email" />
        <TextBox box={form.box("message")} label="Message" />
        <FormFoot form={form} sending="Sending…">
          Send request
        </FormFoot>
      </div>
    </Form>
  );
}
