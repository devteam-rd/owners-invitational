/**
 * Hospitality copy.
 *
 * `ideas`, cocktail options, and mocktail options are unordered.
 * The team has not prioritised them. Add a string to the array.
 * Do not prefix entries with numbers — the page renders bullets.
 */

export type ActionItem = {
  item: string;
  owner: string;
  due: string;
  status: string;
};

export const actionItemsIntro =
  "Track hospitality work here. Add or update a row as items come in.";

export const actionItems: ActionItem[] = [
  {
    item: "Build and send pre-event attendee form to confirmed attendees",
    owner: "TBD",
    due: "TBD",
    status: "Not started",
  },
];

export type WrittenQuestion = {
  id: string;
  kind: "written";
  prompt: string;
};

export type ChoiceQuestion = {
  id: string;
  kind: "choice";
  prompt: string;
  options: string[];
};

export type FormQuestion = WrittenQuestion | ChoiceQuestion;

export const attendeeForm = {
  title: "Pre-event attendee form",
  intro:
    "A form to send to each confirmed attendee before the event, to collect a little background that can help build bridges between strangers.",
  previewNote: "Preview only. Nothing on this page is sent or saved.",
  questions: [
    {
      id: "struggle",
      kind: "written",
      prompt:
        "What's one of your more recent struggles or pain points in your business, and what's made it tough?",
    },
    {
      id: "success",
      kind: "written",
      prompt:
        "What was one of your successes in your business this year, and how did you achieve it?",
    },
    {
      id: "cocktail",
      kind: "choice",
      prompt:
        "If you drink alcohol, which is your preferred cocktail from this list?",
      options: [
        "Old Fashioned",
        "Margarita",
        "Martini",
        "Mojito",
        "Moscow Mule",
        "Negroni",
        "Whiskey Sour",
        "Espresso Martini",
      ],
    },
    {
      id: "mocktail",
      kind: "choice",
      prompt:
        "If you don't drink alcohol, which is your preferred mocktail from this list?",
      options: [
        "Virgin Mojito",
        "Virgin Margarita",
        "Virgin Piña Colada",
        "Shirley Temple",
        "Cucumber Cooler",
        "Ginger Beer Mule (Virgin Moscow Mule)",
        "Arnold Palmer",
        "Sparkling Berry Lemonade",
      ],
    },
  ] satisfies FormQuestion[],
};

export const ideasIntro =
  "Capture hospitality ideas here as they come up. These are not in priority order.";

export const ideas: string[] = ["Placeholder — first idea not yet added"];
