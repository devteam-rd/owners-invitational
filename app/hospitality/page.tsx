import type { Metadata } from "next";
import { Blank } from "@/components/Blank";
import { BulletList } from "@/components/BulletList";
import { DataTable } from "@/components/DataTable";
import { FormPreview } from "@/components/FormPreview";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { shell } from "@/components/shell";
import { StatusText } from "@/components/StatusText";
import { photos } from "@/content/brand";
import {
  actionItems,
  actionItemsIntro,
  ideas,
  ideasIntro,
} from "@/content/hospitality";

export const metadata: Metadata = {
  title: "Hospitality",
};

export default function HospitalityPage() {
  return (
    <>
      <PageIntro
        eyebrow="Before the event"
        title="Hospitality"
        lede="Action items, the pre-event form for confirmed attendees, and ideas that have not been prioritised yet."
        image={photos.firepit}
      />

      <Section title="Action items" intro={actionItemsIntro}>
        <DataTable
          caption="Hospitality action items"
          rows={actionItems}
          rowKey={(row) => row.item}
          columns={[
            {
              header: "Item",
              cell: (row) => row.item,
              className: "w-[46%] font-medium",
            },
            {
              header: "Owner",
              cell: (row) => <Blank value={row.owner} />,
            },
            {
              header: "Due",
              cell: (row) => <Blank value={row.due} />,
            },
            {
              header: "Status",
              cell: (row) => <StatusText status={row.status} />,
            },
          ]}
        />
      </Section>

      <section
        aria-labelledby="attendee-form-title"
        className={`${shell} py-12 md:py-16`}
      >
        <FormPreview />
      </section>

      <Section title="Ideas" intro={ideasIntro}>
        <BulletList items={ideas} />
      </Section>
    </>
  );
}
