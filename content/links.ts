/**
 * Links strip. It is rendered on every tab from the shared layout.
 * Hotel booking is not in this strip; it lives on the Schedule page.
 */
export type HubLink = {
  title: string;
  source: string;
  href: string;
};

export const linksStrip: HubLink[] = [
  {
    title: "Event site",
    source: "theownersinvitational.com",
    href: "https://theownersinvitational.com/",
  },
  {
    title: "Budget sheet",
    source: "Google Sheets",
    href: "https://docs.google.com/spreadsheets/d/1SxQcGfP30gy6N3XSg1ASC0c4t_iXzsPNKVWgkD2AKZU/edit",
  },
  {
    title: "Sponsor Sheet",
    source: "Google Docs",
    href: "https://docs.google.com/document/d/198ATFNneD7PJcqjKG2fn7KorLrYY1GSKu4_tA-l4440/edit",
  },
  {
    title: "Slack resource hub",
    source: "Slack · #owners-invitational",
    href: "https://rotatedigital.slack.com/docs/T0G337WMV/F0CP12WMYUR",
  },
];
