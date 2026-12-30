import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/comins-township";

/** Their logo, traced from the pictures on their Facebook page and their hall rental form. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="shrink-0" onClick={onClick}>
      <Image src="/logo.svg" alt={`${business.name}, home`} width={2445} height={897} loading="eager" className="h-auto w-48 links:w-56" />
    </Link>
  );
}
