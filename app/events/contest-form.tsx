"use client";

import { ChoiceBox, TextBox } from "@/components/boxes";
import { Form, FormFoot, useForm } from "@/components/form";
import { Thanks } from "@/components/thanks";
import { Title } from "@/components/title";
import { contest } from "@/lib/contest";

export function ContestForm() {
  const form = useForm<typeof contest.checks, { street: string }>(contest);
  if (form.done) {
    return (
      <Thanks title="You’re signed up" again="Sign up another home" onAgain={form.again}>
        <p>{form.done.data.street} will be on the light map.</p>
      </Thanks>
    );
  }
  return (
    <div className="card px-6 py-8 sm:px-9">
      <Title>Sign up your lights</Title>
      <Form form={form}>
        <div className="grid gap-3">
          <ChoiceBox box={form.box("entry")} label="What you’d like to do" />
          <TextBox box={form.box("name")} label="Your name" fills="name" />
          <TextBox box={form.box("street")} label="Address of your lights" fills="street-address" />
          <TextBox box={form.box("phone")} label="Phone" />
          <p className="mb-2">Signing up puts your address on the light map. Photos of your lights may be shared, and your name if you win.</p>
          <FormFoot form={form} sending="Signing up…">
            Sign up for free
          </FormFoot>
        </div>
      </Form>
    </div>
  );
}
