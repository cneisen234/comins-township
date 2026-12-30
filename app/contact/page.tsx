import type { Metadata } from "next";
import { Fan } from "@/components/fan";
import { OfficeStatus } from "@/components/office-status";
import { OneLine } from "@/components/one-line";
import { Page } from "@/components/page";
import { Pairs } from "@/components/pairs";
import { OfficialCard } from "@/components/person-card";
import { Picture } from "@/components/picture";
import { DirectionsButton } from "@/components/place";
import { Reach } from "@/components/reach";
import { PageTitle, SmallTitle, Title } from "@/components/title";
import { hoursNow } from "@/data/hours";
import { boardNow, planningNow, type Member } from "@/data/members";
import { business } from "@/lib/comins-township";
import { OFFICE, mapOf } from "@/lib/links";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact", description: `Who to see at ${business.name}, when they’re in, and how to call, visit or send a message.` };

const pairsOf = (members: Member[]) => members.map((m): [string, string] => [m.name, m.role]);

export default async function Contact() {
  const [hours, board, planning] = await Promise.all([hoursNow(), boardNow(), planningNow()]);
  return (
    <Page>
      <section className="bg-tan">
        <div className="wrap grid items-end gap-x-10 lg:grid-cols-[1fr_auto]">
          <div className="pt-10 pb-6 lg:pt-16 lg:pb-14">
            <PageTitle>Contact</PageTitle>
            {hours && <OfficeStatus hours={hours} officials={business.officials} />}
          </div>
          <div className="mx-auto w-full max-w-xl pt-4 lg:w-xl lg:pt-10">
            <Fan hours={hours ?? {}} />
          </div>
        </div>
      </section>

      <section className="bg-beak" data-line-under>
        <div className="wrap py-16 lg:py-24">
          <Title>Who to see</Title>
          <ul className="grid items-start gap-5 lg:grid-cols-3 lg:gap-7">
            {business.officials.map((o) => (
              <li key={o.title}>
                <OfficialCard withAll title={o.title} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-line-under>
        <div className="wrap grid items-start gap-14 py-16 lg:grid-cols-[7fr_5fr] lg:gap-24 lg:py-24">
          <div>
            <Title>Send a message</Title>
            <ContactForm />
          </div>
          <div>
            <div className="photo">
              <Picture src="/photos/township-office.webp" alt="A staff member smiling at a desk in the township office, with a wall calendar behind" width={800} height={800} sizes="(min-width: 64rem) 28rem, 92vw" />
            </div>
            <div className="mt-6">
              <SmallTitle>Township office</SmallTitle>
              <div className="grid gap-2">
                <Reach />
                <p>Mail: {business.mail}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-beak">
        <div className="wrap grid items-start gap-14 pt-16 pb-44 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:pt-24 lg:pb-56">
          <div>
            <Title>Find the office</Title>
            <iframe className="map" src={mapOf(OFFICE)} title={`Map to ${business.name}`} loading="lazy" />
            <div className="mt-6">
              <DirectionsButton to={OFFICE} />
            </div>
          </div>
          <div className="grid gap-10 lg:pt-3">
            <Pairs title="Township Board" pairs={pairsOf(board)} />
            <Pairs title="Planning Commission" pairs={pairsOf(planning)} />
          </div>
        </div>
      </section>
      <OneLine />
    </Page>
  );
}
