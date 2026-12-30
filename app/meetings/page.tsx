import type { Metadata } from "next";
import { OneLine } from "@/components/one-line";
import { Page } from "@/components/page";
import { PageTop, TopList } from "@/components/page-top";
import { PaperList, type PaperKind } from "@/components/paper-list";
import { Picture } from "@/components/picture";
import { PlaceToGo } from "@/components/place";
import { SmallTitle, Title } from "@/components/title";
import { BODIES, meetingsNow } from "@/data/meetings";
import { noticesNow } from "@/data/notices";
import { boardMinutesNow, ordinancesNow, planningMinutesNow, plansNow, policiesNow } from "@/data/papers";
import { HALL_PHOTO } from "@/data/photos";
import { business } from "@/lib/comins-township";
import { dayOf, dayText, fullDay, timeText } from "@/lib/dates";
import { comingUp } from "@/lib/meeting";
import type { Minutes, Paper } from "@/lib/papers";

export const metadata: Metadata = {
  title: "Meetings",
  description: "Township Board and Planning Commission meeting dates, minutes, ordinances, policies and plans for Comins Township.",
};

/** Made again every hour, so a meeting that's over leaves the list the same night. */
export const revalidate = 3600;

const { hall } = business;

const byYear = (minutes: Minutes[]): PaperKind["years"] => {
  const years = Map.groupBy(minutes, (m) => m.day.slice(0, 4));
  return [...years].map(([year, all]) => [year, all.map((m) => ({ title: fullDay(m.day), about: m.about, file: m.file }))]);
};
const ofNoYear = (papers: Paper[]): PaperKind["years"] => [["", papers]];

export default async function Meetings() {
  const [meetings, board, planning, ordinances, policies, plans, notices] = await Promise.all([meetingsNow(), boardMinutesNow(), planningMinutesNow(), ordinancesNow(), policiesNow(), plansNow(), noticesNow()]);
  const next = comingUp(meetings, dayOf(new Date()));
  const kinds: PaperKind[] = [
    { name: "Board minutes", years: byYear(board) },
    { name: "Planning minutes", years: byYear(planning) },
    { name: "Ordinances", years: ofNoYear(ordinances) },
    { name: "Policies", years: ofNoYear(policies) },
    { name: "Plans and drafts", years: ofNoYear([...notices, ...plans]) },
  ];
  return (
    <Page>
      <PageTop title="Meetings">
        <TopList items={BODIES.map((b) => ({ name: b.name, about: b.meets }))} />
      </PageTop>

      <section className="bg-beak" data-line-under>
        <div className="wrap grid gap-14 pt-12 pb-20 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:pb-28">
          <div>
            <div className="pl-17">
              <Title>Next meetings</Title>
            </div>
            <div className="timeline">
              <ol className="grid gap-9">
                {next.map((m, i) => (
                  <li key={m.day + m.who} className={i ? undefined : "card"}>
                    <p className="when">{dayText(m.day)}</p>
                    <div className="mt-2">
                      <SmallTitle>{m.who}</SmallTitle>
                      <p>
                        {m.what} at {timeText(m.time)}, {m.where}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <span data-line-along />
            </div>
            <div className="mt-9 grid gap-2 pl-17">
              {BODIES.filter((b) => !next.some((m) => m.who === b.name)).map((b) => (
                <p key={b.name}>The {b.name}’s next dates aren’t posted yet.</p>
              ))}
            </div>
          </div>
          <div className="max-lg:pl-17">
            <div className="photo photo-hall">
              <Picture {...HALL_PHOTO} sizes="(min-width: 64rem) 50rem, 120vw" />
            </div>
            <div className="mt-6">
              <PlaceToGo named place={hall} />
            </div>
          </div>
        </div>
      </section>

      <section id="minutes">
        <div className="wrap pt-16 pb-44 lg:pt-24 lg:pb-56">
          <Title>Minutes and documents</Title>
          <PaperList kinds={kinds} />
        </div>
      </section>
      <OneLine />
    </Page>
  );
}
