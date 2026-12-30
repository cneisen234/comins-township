import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Anchor, ButtonLink } from "@/components/button";
import { FeeList } from "@/components/fee-list";
import { OneLine } from "@/components/one-line";
import { Page } from "@/components/page";
import { PageTop } from "@/components/page-top";
import { Papers } from "@/components/paper-row";
import { PayOnline } from "@/components/pay-online";
import { OfficialCard, OfficialTimes, PersonCard } from "@/components/person-card";
import { Quilt } from "@/components/quilt";
import { SmallTitle, Title } from "@/components/title";
import { ROUTINE_PERMIT, TRUCKLOAD, burialFeesNow, graveFeesNow, zoningFeesNow } from "@/data/fees";
import { formsNow } from "@/data/forms";
import { fireNow } from "@/data/members";
import { servicesNow } from "@/data/services";
import { business } from "@/lib/comins-township";
import { price } from "@/lib/format";

const { assessor, cemetery } = business;

export const metadata: Metadata = {
  title: "Services",
  description: "Property taxes, zoning permits, property records, elections, the cemetery, the fire department and FOIA requests in Comins Township.",
};

/** One service. Its `id` is what the quilt and the other pages link to. */
function Service({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className="scroll-mt-8">
      <Title>{title}</Title>
      <div className="grid gap-6">{children}</div>
    </div>
  );
}

export default async function Services() {
  const [services, forms, fire, zoningFees, graveFees, burialFees] = await Promise.all([servicesNow(), formsNow(), fireNow(), zoningFeesNow(), graveFeesNow(), burialFeesNow()]);
  return (
    <Page>
      <PageTop title="Services">
        <p className="mb-10 text-xl/relaxed lg:mb-16">Forms, fees and who to see for each one.</p>
      </PageTop>

      <section className="bg-beak" data-line-under>
        <div className="wrap py-14 lg:py-20">
          <Quilt services={services} />
        </div>
      </section>

      <section data-line-under>
        <div className="wrap grid gap-16 py-16 lg:grid-cols-2 lg:gap-24 lg:py-24">
          <Service id="taxes" title="Property taxes">
            <p>Pay online, or see the treasurer at the township office.</p>
            <div>
              <PayOnline>
                <p>To pay now, see the treasurer at the township office.</p>
                <OfficialTimes title="Treasurer" />
              </PayOnline>
            </div>
            <OfficialCard title="Treasurer" />
          </Service>
          <Service id="records" title="Property records">
            <p>Look up a property’s records online, or ask the assessor.</p>
            <div>
              <ButtonLink line href={assessor.records}>
                Search property records
              </ButtonLink>
            </div>
            <PersonCard name={assessor.name} title="Assessor">
              <p>{assessor.mail}</p>
            </PersonCard>
            <Papers papers={forms.records} />
          </Service>
        </div>
      </section>

      <section className="bg-beak" data-line-under>
        <div className="wrap grid gap-12 py-16 lg:grid-cols-2 lg:gap-24 lg:py-24">
          <Service id="zoning" title="Zoning permits">
            <div>
              <SmallTitle>How to apply</SmallTitle>
              <ol className="grid list-decimal gap-2 pl-6">
                <li>Fill out the whole application, with a description of the project, the address and the parcel ID.</li>
                <li>Add a blueprint or an ink sketch to approximate scale. The instructions list what it has to show.</li>
                <li>Include a {price(ROUTINE_PERMIT.cents)} check made out to Comins Township.</li>
                <li>Bring everything to the township office, or mail it to {business.mail}.</li>
              </ol>
            </div>
            <OfficialCard title="Supervisor" as="Supervisor and Zoning Administrator" />
          </Service>
          <div className="grid content-start gap-10 lg:pt-3">
            <FeeList title="Fees" fees={zoningFees} />
            <Papers papers={forms.zoning} />
          </div>
        </div>
      </section>

      <section data-line-under>
        <div className="wrap grid gap-12 py-16 lg:grid-cols-2 lg:gap-24 lg:py-24">
          <Service id="cemetery" title={cemetery.name}>
            <p>{cemetery.where}. A household can usually buy up to four graves, and every grave needs a vault. The chapel is free to use.</p>
            <OfficialCard title="Clerk" as="Clerk and Cemetery Sexton" />
            <Papers papers={forms.cemetery} />
          </Service>
          <div className="grid content-start gap-10 lg:pt-3">
            <FeeList title="Price of a grave" fees={graveFees} />
            <FeeList title="Burial" fees={burialFees} />
          </div>
        </div>
      </section>

      <section className="bg-beak">
        <div className="wrap grid gap-16 pt-16 pb-44 lg:grid-cols-3 lg:gap-14 lg:pt-24 lg:pb-56">
          <Service id="elections" title="Elections">
            <p>
              Register to vote at the township office, the county clerk’s office or a Secretary of State branch. Forms are at{" "}
              <Anchor href="https://www.mi.gov/vote" className="link">
                mi.gov/vote
              </Anchor>
              . Absentee ballots come from the township clerk.
            </p>
            <OfficialCard title="Clerk" />
            <Papers papers={forms.elections} />
          </Service>
          <Service id="fire" title="Fire department">
            <p>In an emergency, call 911.</p>
            <p>For Comins and Clinton Township residents, the department fills pools, ponds and small ice rinks: {price(TRUCKLOAD.cents)} a truckload, plus the volunteer driver’s pay. Applications go to the township clerk.</p>
            <PersonCard name={fire.chief.name} title={fire.chief.role}>
              {fire.others.map((m) => (
                <p key={m.name}>
                  {m.name}, {m.role}
                </p>
              ))}
            </PersonCard>
            <Papers papers={forms.fire} />
          </Service>
          <Service id="foia" title="FOIA requests">
            <p>Ask for a public record on the request form, in a letter or email, or in person. Describe the record well enough for the township to find it.</p>
            <OfficialCard title="Clerk" as="Clerk and FOIA Coordinator" />
            <Papers papers={forms.foia} />
          </Service>
        </div>
      </section>
      <OneLine />
    </Page>
  );
}
