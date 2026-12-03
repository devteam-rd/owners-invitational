import type { Metadata } from "next";
import { Blank } from "@/components/Blank";
import { DataTable } from "@/components/DataTable";
import { PageIntro } from "@/components/PageIntro";
import { Palette } from "@/components/Palette";
import { Section } from "@/components/Section";
import { StatusText } from "@/components/StatusText";
import { photos } from "@/content/brand";
import {
  marketingVendors,
  paletteIntro,
  vendorsIntro,
} from "@/content/marketing";

export const metadata: Metadata = {
  title: "Marketing",
};

export default function MarketingPage() {
  return (
    <>
      <PageIntro
        eyebrow="Still open"
        title="Marketing"
        lede="Videography, photography, branded materials, and merch. No vendor is booked yet."
        image={photos.fairway}
      />

      <Section title="Vendors" intro={vendorsIntro}>
        <DataTable
          caption="Marketing vendors"
          rows={marketingVendors}
          rowKey={(row) => row.category}
          columns={[
            {
              header: "Category",
              cell: (row) => row.category,
              className: "font-medium whitespace-nowrap",
            },
            {
              header: "Vendor",
              cell: (row) => <Blank value={row.vendor} />,
            },
            {
              header: "Contact",
              cell: (row) => <Blank value={row.contact} />,
            },
            {
              header: "Quote",
              cell: (row) => <Blank value={row.quote} />,
            },
            {
              header: "Status",
              cell: (row) => <StatusText status={row.status} />,
            },
            {
              header: "Notes",
              cell: (row) => <Blank value={row.notes} />,
            },
          ]}
        />
      </Section>

      <Section title="Brand colors" intro={paletteIntro}>
        <Palette />
      </Section>
    </>
  );
}
