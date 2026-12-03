/**
 * Team-facing schedule. This is the hub version, not the public site.
 *
 * Sunday is departures only. Do not copy the public site's optional Sunday
 * round, Friday mixer time, or Saturday mastermind into this file unless
 * the team confirms those are back on the plan.
 *
 * `confirmed` may be true only for the 1:00 PM MST shotgun starts.
 * Everything else stays TBC until the team locks it.
 */

export type GlanceItem = {
  label: string;
  value: string;
  href?: string;
};

export const atAGlance: GlanceItem[] = [
  {
    label: "Dates",
    value: "Thursday, March 4 – Sunday, March 7, 2027",
  },
  {
    label: "Host hotel",
    value: "JW Marriott Phoenix Desert Ridge, Scottsdale/Phoenix",
  },
  {
    label: "Room block",
    value: "Closes February 4, 2027",
  },
  {
    label: "Hotel booking",
    value: "Passkey room block",
    href: "https://book.passkey.com/gt/221865083?gtid=db2821f394f8fe26681c7f738330f6f1",
  },
  { label: "Attendees", value: "About 75" },
  { label: "Status", value: "Tentative" },
];

export const tentativeNote = {
  title: "Tentative schedule",
  body: "Times are still to be confirmed, except the 1:00 PM MST shotgun starts on Friday and Saturday. All times are local to Phoenix, which stays on MST year-round.",
};

export type ScheduleItem = {
  item: string;
  time: string;
  place: string;
  confirmed: boolean;
};

export type ScheduleDay = {
  id: string;
  weekday: string;
  date: string;
  items: ScheduleItem[];
};

export const days: ScheduleDay[] = [
  {
    id: "thu",
    weekday: "Thursday",
    date: "March 4",
    items: [
      {
        item: "Arrival",
        time: "TBC",
        place: "JW Marriott Desert Ridge",
        confirmed: false,
      },
      {
        item: "Welcome reception",
        time: "TBC",
        place: "—",
        confirmed: false,
      },
      { item: "Night golf", time: "TBC", place: "—", confirmed: false },
    ],
  },
  {
    id: "fri",
    weekday: "Friday",
    date: "March 5",
    items: [
      { item: "Breakfast", time: "TBC", place: "—", confirmed: false },
      { item: "Morning sessions", time: "TBC", place: "—", confirmed: false },
      { item: "Lunch", time: "TBC", place: "—", confirmed: false },
      {
        item: "First round, Palmer Course",
        time: "1:00 PM MST shotgun",
        place: "Wildfire Golf Club",
        confirmed: true,
      },
      { item: "Dinner", time: "TBC", place: "—", confirmed: false },
    ],
  },
  {
    id: "sat",
    weekday: "Saturday",
    date: "March 6",
    items: [
      { item: "Breakfast", time: "TBC", place: "—", confirmed: false },
      { item: "Morning sessions", time: "TBC", place: "—", confirmed: false },
      { item: "Lunch", time: "TBC", place: "—", confirmed: false },
      {
        item: "Second round, Faldo Course",
        time: "1:00 PM MST shotgun",
        place: "Wildfire Golf Club",
        confirmed: true,
      },
      {
        item: "Awards dinner",
        time: "TBC; ends around 10:00 PM MST",
        place: "Meritage Tavern Terrace",
        confirmed: false,
      },
    ],
  },
  {
    id: "sun",
    weekday: "Sunday",
    date: "March 7",
    items: [
      { item: "Departures", time: "TBC", place: "—", confirmed: false },
    ],
  },
];

export const sundayNote =
  "Sunday events were removed from the plan. Sunday is departures only.";

export type Vendor = {
  vendor: string;
  role: string;
  contact: string;
};

export const keyVendors: Vendor[] = [
  {
    vendor: "Inspired Events",
    role: "Event planner",
    contact: "Erin Rohr",
  },
  {
    vendor: "JW Marriott Phoenix Desert Ridge",
    role: "Host hotel",
    contact: "Jackie Herron",
  },
  {
    vendor: "Meritage Tavern Terrace",
    role: "Awards dinner, Saturday March 6",
    contact: "Mayra O'Harris",
  },
  {
    vendor: "Wildfire Golf Club",
    role: "Palmer Course Friday and Faldo Course Saturday, both 1:00 PM MST shotgun starts",
    contact: "—",
  },
];
