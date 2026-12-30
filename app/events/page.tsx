import type { Metadata } from "next";
import { CornOrWheat } from "@/components/fan";
import { OneLine } from "@/components/one-line";
import { Page } from "@/components/page";
import { PageTop, TopList } from "@/components/page-top";
import { Picture } from "@/components/picture";
import { Things } from "@/components/things";
import { SmallTitle, Title } from "@/components/title";
import { CHRISTMAS, HARVEST, calendarNow } from "@/data/events";
import { FESTIVAL_PHOTO } from "@/data/photos";
import { business } from "@/lib/comins-township";
import { CATEGORIES, CONTEST_RULES, LAST_CONTEST, PRIZES } from "@/lib/contest";
import { price } from "@/lib/format";
import { ContestForm } from "./contest-form";

export const metadata: Metadata = {
  title: "Events",
  description: "The community calendar, the Harvest Festival and Christmas in Fairview, with sign-up for the holiday lighting contest.",
};

export default async function Events() {
  const calendar = await calendarNow();
  return (
    <Page>
      <PageTop title="Events">
        <TopList
          items={[
            { href: "#harvest", name: HARVEST.title, about: HARVEST.month },
            { href: "#christmas", name: CHRISTMAS.title, about: CHRISTMAS.month },
          ]}
        />
      </PageTop>

      <section className="bg-beak" data-line-under>
        <div className="wrap py-16 lg:py-24">
          <Title>Community calendar</Title>
          <p>From the 2026 calendar. The dates for 2027 aren’t posted yet.</p>
          <ul className="mt-10 grid gap-x-14 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {calendar.map((m) => (
              <li key={m.month}>
                <p className="when">{m.month}</p>
                <div className="mt-3">
                  <Things things={m.events} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="harvest" data-line-under>
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:py-24">
          <div className="photo">
            <Picture {...FESTIVAL_PHOTO} sizes="(min-width: 64rem) 42rem, 92vw" />
          </div>
          <div>
            <Title>{HARVEST.title}</Title>
            <p className="text-xl/relaxed">
              In {HARVEST.month} at {business.park.name}, starting at {HARVEST.from}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-tan" data-line-under>
        <div className="wrap pt-16 lg:pt-24">
          <div className="text-center">
            <Title>Corn or wheat?</Title>
            <p className="mx-auto max-w-xl text-xl/relaxed">At the {HARVEST.title}, a turkey picks one to predict the winter.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 xl:mt-4 xl:grid-cols-[1fr_auto_1fr] xl:items-center xl:gap-x-12">
            <div className="text-center xl:text-right">
              <p className="when">Corn</p>
              <p>An earlier but milder winter.</p>
            </div>
            <div className="mx-auto w-60 max-xl:order-last max-xl:col-span-2 sm:w-md lg:w-2xl xl:self-end">
              <CornOrWheat />
            </div>
            <div className="text-center xl:text-left">
              <p className="when">Wheat</p>
              <p>A harsh winter.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="christmas" className="night" data-line-lights>
        <div className="h-14 lg:h-20" data-line-under />
        <div className="wrap grid items-start gap-14 pt-32 pb-44 lg:grid-cols-2 lg:gap-20 lg:pb-60">
          <div>
            <Title>{CHRISTMAS.title}</Title>
            <p className="text-xl/relaxed">
              In {CHRISTMAS.month}, the tree lighting and VIP sale start at {CHRISTMAS.from}. The winners of the lighting contest are announced there.
            </p>

            <div className="mt-12">
              <SmallTitle>Holiday lighting contest</SmallTitle>
              <p>
                Sponsored by the Fairview Business Association. There are two ways to win, with prizes worth {price(PRIZES.first)}, {price(PRIZES.second)} and {price(PRIZES.third)} in each.
              </p>
              <div className="mt-5">
                <Things things={Object.values(CATEGORIES)} />
              </div>
            </div>

            <div className="mt-9">
              <SmallTitle>To enter</SmallTitle>
              <ul className="grid list-disc gap-2 pl-5">
                {CONTEST_RULES.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
              <p className="mt-5">{LAST_CONTEST}</p>
            </div>
          </div>
          <ContestForm />
        </div>
      </section>
      <OneLine lights />
    </Page>
  );
}
