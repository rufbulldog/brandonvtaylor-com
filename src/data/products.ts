// Detail pages for the weekend products (/apps/<slug>). The short facts (blurb,
// period, tags, links) stay in `projects` in resume.ts, matched by slug; this
// file holds what only the detail page needs.
//
// Screenshots show each app's sample data. Keep private names, places and
// people out of copy, file names and pictures: this repo is public, and a test
// checks the built site.

export interface Shot {
  src: string;
  alt: string;
}

export interface Product {
  /** URL segment, and the `slug` of its entry in `projects`. */
  slug: string;
  /** The pitch in one line. */
  tagline: string;
  /** Who it's for and the problem it solves. */
  pitch: string[];
  /** Small facts beside the pitch. */
  facts: { label: string; value: string }[];
  hero: Shot;
  /** The main features, each with its own screenshot. */
  features: { title: string; body: string; shot: Shot }[];
  /** Everything else worth knowing, one line each. */
  more: string[];
  /** How it's built. */
  built: string[];
}

export const products: Product[] = [
  {
    slug: "chef-buddy",
    tagline: "One great Sunday dinner a week.",
    pitch: [
      "Most recipe apps are for collecting recipes. Chef Buddy is for cooking one: the family meal at the end of the week, with everything that has to happen before it.",
      "Give it a recipe in any form and it becomes one clear card. The card fills the shopping list, and on Sunday it walks you through each step with the right ingredients and timers beside it.",
    ],
    facts: [
      { label: "For", value: "The person who cooks Sunday dinner" },
      { label: "Runs on", value: "iPhone and iPad" },
      { label: "Status", value: "On TestFlight" },
    ],
    hero: {
      src: "/shots/chef-sunday.webp",
      alt: "Sunday's meal: sheet-pan chicken thighs with green beans and bread, and ideas for next time",
    },
    features: [
      {
        title: "Any recipe becomes one card",
        body: "Add a recipe from a website, a photo of a cookbook page, pasted text or Safari's Share menu. You check it before it's saved, and step photos land beside their steps.",
        shot: { src: "/shots/chef-recipe.webp", alt: "A recipe card for salmon with dill rice" },
      },
      {
        title: "It suggests what you haven't had lately",
        body: "Ideas for Sunday skip anything cooked in the last six weeks, anything that got a thumbs down, and side dishes.",
        shot: { src: "/shots/chef-recipes.webp", alt: "The recipe library, sorted by what hasn't been made lately" },
      },
      {
        title: "The shopping list writes itself",
        body: "Sunday's dishes fill the list, grouped by store section, with the things you always buy one tap away. It works without signal in the store.",
        shot: { src: "/shots/chef-shopping.webp", alt: "A shopping list grouped into produce, meat, dairy and pantry" },
      },
      {
        title: "Cook one step at a time",
        body: "Large text, only the ingredients that step needs, and timers that keep running on the Lock Screen. Switch between dishes as you go.",
        shot: { src: "/shots/chef-cook.webp", alt: "Step 3 of 5 with a roast timer running" },
      },
    ],
    more: [
      "Several dishes planned, shopped for and cooked as one meal",
      "Start times worked back from when you want to eat",
      "Search a dozen recipe sites at once, or talk through ideas in a chat that knows your library",
      "Family food rules, set once, that search and chat both follow",
      "Make more or less of a recipe, and the shopping list follows",
      "A log of past meals with photos, ratings and notes",
      "A weekly reminder, and sync between iPhone and iPad",
    ],
    built: [
      "The app works fully on the device and syncs when it can. A small serverless backend on AWS CDK handles sign-in, sync and photos.",
      "Claude on Amazon Bedrock reads recipes out of web pages and photos, and answers in the brainstorm chat.",
    ],
  },
  {
    slug: "ferry-tracker",
    tagline: "Know when to leave for the boat.",
    pitch: [
      "The ferry schedule tells you when the boat leaves. It doesn't tell you when you should. That depends on how you travel, how full the boat is and whether it's running late.",
      "Ferry Tracker learns how long your own trip to the dock takes, watches the live boats, and gives you one number: leave in this many minutes.",
    ],
    facts: [
      { label: "For", value: "Washington State Ferries commuters" },
      { label: "Runs on", value: "iPhone, the Lock Screen and CarPlay" },
      { label: "Status", value: "On TestFlight" },
    ],
    hero: {
      src: "/shots/ferry-next.webp",
      alt: "The next sailing, with minutes until you should leave and car spaces left",
    },
    features: [
      {
        title: "Leave-by times from your own trips",
        body: "Time a few rides to the dock and the app stops guessing. It uses a trimmed mean, so one bad day doesn't throw it off, and shows how it got the number.",
        shot: { src: "/shots/ferry-timer.webp", alt: "Recorded trip times for each leg of the commute" },
      },
      {
        title: "Every boat, live",
        body: "Boats move on the map as they cross, with how late each one is running and when it docks.",
        shot: { src: "/shots/ferry-map.webp", alt: "A live map of the boats on a route" },
      },
      {
        title: "Which sailing can you count on?",
        body: "Typical delay, on-time rate and how full the car deck gets, for each sailing, over the last week or month.",
        shot: { src: "/shots/ferry-trends.webp", alt: "Delay and fullness trends for each sailing" },
      },
    ],
    more: [
      "A car-space meter that fills as the boat loads",
      "A warning when drivers are likely to miss the boat walk-ons will catch",
      "One-tap “boarded” text with your arrival time",
      "The nearest terminal picked from where you are",
      "Service alerts that add time to your plan",
      "A planner for any future day",
      "Terminal cameras",
    ],
    built: [
      "A scheduled Lambda records capacity and delays every two minutes, so the trends build up without the app being open. A proxy keeps the ferry system's API key off the phone.",
      "Leave-by times come from a trimmed mean over your recorded trips, with fixed defaults until there are enough of them.",
    ],
  },
  {
    slug: "family-retreat-booking",
    tagline: "One shared cabin, no group-text negotiations.",
    pitch: [
      "An extended family shares a cabin on the water, and each branch gets its own weeks. Working out who's going when shouldn't take a chain of messages.",
      "So it's one calendar. Pick your days, and if it's someone else's week the app tells you who has to say yes and asks them for you.",
    ],
    facts: [
      { label: "For", value: "One extended family" },
      { label: "Runs on", value: "iPhone, Android and the web" },
      { label: "Status", value: "In use since 2023" },
    ],
    hero: {
      src: "/shots/retreat-home.webp",
      alt: "The home screen during a stay, with a request waiting for approval",
    },
    features: [
      {
        title: "Everyone's weeks in one list",
        body: "A continuous calendar of family weeks shows whose turn it is and who's staying, with no month to page through.",
        shot: { src: "/shots/retreat-calendar.webp", alt: "A calendar of family weeks with booked stays" },
      },
      {
        title: "Ask before you book",
        body: "Tap your first and last day. Before anything is sent, you see whose week it is and who will approve it.",
        shot: { src: "/shots/retreat-booking.webp", alt: "Picking three days in another family member's week" },
      },
      {
        title: "Is there enough water to sail?",
        body: "At low tide the water is too shallow for a boat. The tides page turns the tide table into the hours when a boat will float.",
        shot: { src: "/shots/retreat-tides.webp", alt: "Tide chart with the hours that are deep enough to sail" },
      },
      {
        title: "Everything about the house",
        body: "WiFi, heat, weather, propane, chores and the checkout list, in the order you need them: arriving, staying, leaving.",
        shot: { src: "/shots/retreat-cabin.webp", alt: "Cabin page with WiFi, propane, tasks and checkout list" },
      },
    ],
    more: [
      "Approve or decline a stay from the app or straight from the email",
      "Check in and check out, so the week's owners know who's there",
      "A propane log that warns the family when the tank runs low",
      "An assistant that answers questions about tides, tasks and bookings, and can suggest a stay",
      "Shared photos and notes",
      "WiFi details that still open with no signal",
      "Face ID or fingerprint unlock",
    ],
    built: [
      "One React Native codebase serves iPhone, Android and the web. The backend is all defined in code with AWS SAM: Cognito, API Gateway, Lambda, DynamoDB, SES, S3 and CloudFront.",
      "The assistant runs on Amazon Bedrock. It can propose a booking, but only a person's tap makes one.",
    ],
  },
  {
    slug: "cabin-weekend",
    tagline: "Two friends, one weekend, nothing forgotten.",
    pitch: [
      "A cabin weekend is a small project: who catches which ferry, what to cook, who brings the coffee, what we said we'd talk about. It usually lives in a dozen half-read messages.",
      "Cabin Weekend puts it in one place for the two people going. Before the trip it's a plan. During it, it shows what's next. Afterward, it's the record of how it went.",
    ],
    facts: [
      { label: "For", value: "Two friends who share a cabin weekend" },
      { label: "Runs on", value: "iPhone, iPad and Android" },
      { label: "Status", value: "In private testing on both stores" },
    ],
    hero: {
      src: "/shots/weekend-plan.webp",
      alt: "The plan: what still needs doing first, then what's ready",
    },
    features: [
      {
        title: "Today, in order",
        body: "Everything coming up on one page: the next meal, the best hours to paddle or walk, what to talk about. Drag things into the order you like.",
        shot: { src: "/shots/weekend-today.webp", alt: "Today at the cabin: the next meal and the best times to kayak or walk" },
      },
      {
        title: "Scan the recipe card, then cook",
        body: "Photograph a recipe card and get timed steps. Pick when you want to eat and each step gets its own start time.",
        shot: { src: "/shots/weekend-cook.webp", alt: "Steak frites with a start time for each step" },
      },
      {
        title: "A timeline of the trip",
        body: "Arrivals, paddles, photos, notes and the shuffleboard score, kept by day. Workouts come in from an Apple Watch or Fitbit.",
        shot: { src: "/shots/weekend-timeline.webp", alt: "A trip's timeline with a walk, a game, a meal and notes" },
      },
      {
        title: "Who owes whom",
        body: "Add a cost or scan the receipt. The app splits it and gives you one number to settle.",
        shot: { src: "/shots/weekend-costs.webp", alt: "Trip costs split evenly between two people" },
      },
    ],
    more: [
      "A ferry picker that works back from when you want to arrive",
      "The best hours to paddle or walk, from tide, daylight and forecast",
      "Shopping lists by stop, and a list of who's bringing what",
      "Movie shortlist where both people vote",
      "Running game records across trips",
      "A photo reel of each weekend",
      "Posts made without signal send themselves later",
    ],
    built: [
      "Expo on both phones, with a small AWS SAM backend: an HTTP API, Lambda and DynamoDB. It shares sign-in with the family booking app, so there's no second account.",
      "Claude on Amazon Bedrock turns photos of recipe cards into steps and timings.",
    ],
  },
];
