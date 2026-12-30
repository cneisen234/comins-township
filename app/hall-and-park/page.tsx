import type { Metadata } from "next";
import { FeeList } from "@/components/fee-list";
import { Gallery } from "@/components/gallery";
import { OneLine } from "@/components/one-line";
import { Page } from "@/components/page";
import { PageTop, TopList } from "@/components/page-top";
import { Papers } from "@/components/paper-row";
import { OfficialCard } from "@/components/person-card";
import { Picture } from "@/components/picture";
import { PlaceToGo } from "@/components/place";
import { Things } from "@/components/things";
import { SmallTitle, Title } from "@/components/title";
import { formsNow } from "@/data/forms";
import { hallRulesNow } from "@/data/hall";
import { inTheParkNow } from "@/data/park";
import { HALL_PHOTO, parkPhotosNow } from "@/data/photos";
import { business } from "@/lib/comins-township";
import { RENTERS } from "@/lib/rental";
import { RentalForm } from "./rental-form";

const { hall, park } = business;

export const metadata: Metadata = {
  title: "Hall & Park",
  description: `Rent ${hall.name}, which seats ${hall.seats}, and see Boney Park: free putt putt, an ice rink, a playground and volleyball.`,
};

const PLACES = [
  { href: "#hall", name: hall.name, about: hall.address.street },
  { href: "#park", name: park.name, about: park.address.street },
];

export default async function HallAndPark() {
  const [photos, rules, inThePark, forms] = await Promise.all([parkPhotosNow(), hallRulesNow(), inTheParkNow(), formsNow()]);
  return (
    <Page>
      <PageTop title="Hall & Park">
        <TopList items={PLACES} />
      </PageTop>

      <section id="hall" className="bg-beak" data-line-under>
        <div className="wrap grid items-start gap-12 py-16 lg:grid-cols-[6fr_7fr] lg:gap-20 lg:py-24">
          <div>
            <Title>Rent the hall</Title>
            <div className="grid gap-6">
            <p className="text-xl/relaxed">It seats {hall.seats}, and has a kitchen.</p>
            <FeeList title="Rates" fees={Object.values(RENTERS)} />
            <p>Setting up before the day of the event adds a half-day fee. The rental fee isn’t refundable.</p>
            </div>
          </div>
          <div>
            <div className="photo photo-hall">
              <Picture {...HALL_PHOTO} sizes="(min-width: 64rem) 66rem, 145vw" />
            </div>
            <div className="mt-6">
              <PlaceToGo place={hall} />
            </div>
          </div>
        </div>
      </section>

      <section data-line-under>
        <div className="wrap grid items-start gap-14 py-16 lg:grid-cols-2 lg:gap-24 lg:py-24">
          <div>
            <Title>Ask for a day</Title>
            <RentalForm />
          </div>
          <div className="grid gap-8">
            <div>
              <SmallTitle>Rules of the hall</SmallTitle>
              <ul className="rows">
                {rules.map((rule) => (
                  <li key={rule} className="py-3">
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
            <OfficialCard title="Clerk" as="Clerk, for hall and pavilion rentals" />
            <Papers papers={forms.hall} />
          </div>
        </div>
      </section>

      <section id="park" className="bg-beak">
        <div className="wrap grid items-start gap-6 pt-16 pb-44 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pt-24 lg:pb-56">
          <div>
            <Title>{park.name}</Title>
            <PlaceToGo place={park} />
            <div className="mt-9">
              <Things things={inThePark} />
            </div>
          </div>
          <Gallery photos={photos} label="Photos of Boney Park" />
        </div>
      </section>
      <OneLine />
    </Page>
  );
}
