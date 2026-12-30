import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { Folded } from "@/components/folded";
import { Message } from "@/components/message";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Folded>
      <Message isPage title="Page not found">
        <p>The page may have moved, or the address has a typo.</p>
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </Message>
    </Folded>
  );
}
