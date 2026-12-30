"use client";

import { useEffect, useTransition } from "react";
import { Button } from "@/components/button";
import { Folded } from "@/components/folded";
import { Message } from "@/components/message";

export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  const [trying, start] = useTransition();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Folded>
      <Message isPage arrives title="This page didn’t load">
        <p>Please try again in a moment.</p>
        <Button off={trying} onClick={() => start(retry)}>
          {trying ? "Trying…" : "Try again"}
        </Button>
      </Message>
    </Folded>
  );
}
