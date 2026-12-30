import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { Fan } from "@/components/fan";
import { OfficeStatus } from "@/components/office-status";
import { OneLine } from "@/components/one-line";
import { Page } from "@/components/page";
import { Papers } from "@/components/paper-row";
import { Picture } from "@/components/picture";
import { PageTitle, SmallTitle, Title } from "@/components/title";
import { eventsNow } from "@/data/events";
import { hoursNow } from "@/data/hours";
import { meetingsNow } from "@/data/meetings";
import { noticesNow } from "@/data/notices";
import { FESTIVAL_PHOTO } from "@/data/photos";
import { servicesNow } from "@/data/services";
import { business } from "@/lib/comins-township";
import { dayOf, shortDay, timeText, weekdayOf } from "@/lib/dates";
import { NO_DATES, comingUp } from "@/lib/meeting";

export const metadata: Metadata = { title: { absolute: business.name }, description: business.description };

/** Made again every hour, so a meeting that's over leaves the list the same night. */
export const revalidate = 3600;

const MEETINGS_SHOWN = 3;

export default async function Home() {
  const [hours, services, meetings, notices, events] = await Promise.all([hoursNow(), servicesNow(), meetingsNow(), noticesNow(), eventsNow()]);
  const common = services.filter((s) => s.about);
  const next = comingUp(meetings, dayOf(new Date())).slice(0, MEETINGS_SHOWN);
  return (
    <Page>
      <section className="bg-tan">
        <div className="wrap grid items-end lg:min-h-140 lg:grid-cols-[2fr_4fr]">
          <div className="relative z-2 pt-10 pb-4 lg:pt-16 lg:pb-20">
            <p className="hand mb-3">Beautiful Oscoda County</p>
            <PageTitle>Welcome to Comins Township</PageTitle>
            {hours && <OfficeStatus hours={hours} officials={business.officials} />}
          </div>
          <div className="-mx-3 lg:-mr-8 lg:ml-0">
            <Fan hours={hours ?? {}} />
          </div>
        </div>
      </section>

      <section className="bg-beak" data-line-under>
        <div className="wrap py-16 lg:py-24">
          <Title>Township services</Title>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {common.map((s) => (
              <li key={s.title}>
                <Link href={s.href} className="card card-link block h-full px-6 py-5">
                  <SmallTitle>{s.title}</SmallTitle>
                  <p>{s.about}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-line-under>
        <div className="wrap grid gap-16 py-16 lg:grid-cols-2 lg:gap-24 lg:py-24">
          <div>
            <Title>Next meetings</Title>
            {!next.length && <p>{NO_DATES}</p>}
            <ul className="rows">
              {next.map((m) => (
                <li key={m.day + m.who} className="flex items-baseline gap-4 py-4">
                  <p className="when w-26 shrink-0">{shortDay(m.day)}</p>
                  <div>
                    <SmallTitle>{m.who}</SmallTitle>
                    <p>{m.what}</p>
                    <p className="text-soft">
                      {weekdayOf(m.day)} at {timeText(m.time)}, {m.where}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ButtonLink line href="/meetings">
                All meetings and minutes
              </ButtonLink>
            </div>
          </div>
          <div>
            <Title>Public notices</Title>
            <Papers papers={notices} />
          </div>
        </div>
      </section>

      <section className="bg-beak" data-line-under>
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-28">
          <div>
            <Title>Wild Turkey Capital of Michigan</Title>
            <p className="text-xl/relaxed">
              Comins Township is located in the near-northeast corner of Oscoda County. It consists of a mixture of hilly, fertile farmland to the west and the Huron National Forest to the east, and includes a
              few private lakes, camps and ranches.
            </p>
            <p className="mt-4 text-xl/relaxed">Its largest community is Fairview, at the north junction of M-33 and M-72, about nine miles northeast of Mio.</p>
          </div>
          <div className="relative pb-16 pl-6 sm:pl-16">
            <div className="photo">
              <Picture src="/photos/lake-beach.webp" alt="A sandy beach on a lake, seen from under tall trees" width={1500} height={1015} sizes="(min-width: 64rem) 42rem, 92vw" />
            </div>
            <div className="photo photo-over absolute bottom-0 left-0 w-2/5">
              <Picture src="/photos/fairview-sign.webp" alt="The road sign: Fairview, Wild Turkey Capital of Michigan" width={960} height={960} sizes="(min-width: 64rem) 18rem, 38vw" />
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap grid items-center gap-12 pt-16 pb-44 lg:grid-cols-[7fr_6fr] lg:gap-20 lg:pt-28 lg:pb-56">
          <div className="photo photo-festival">
            <Picture {...FESTIVAL_PHOTO} sizes="(min-width: 64rem) 66rem, 150vw" />
          </div>
          <div>
            <Title>Every year in Fairview</Title>
            <ul className="rows">
              {events.map((e) => (
                <li key={e.title} className="py-4">
                  <p className="when">{e.when}</p>
                  <div className="mt-1">
                    <SmallTitle>{e.title}</SmallTitle>
                    <p>{e.about}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ButtonLink line href="/events">
                All events
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <OneLine />
    </Page>
  );
}
