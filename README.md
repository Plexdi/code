# University Room Booking

A simple web app for booking university rooms. You search for a date, time, duration and group size, compare the rooms that are free, and book one. You can then view, change or cancel your bookings.

Built with Next.js 16, React 19, TypeScript and Tailwind CSS for the M40707 Web & Mobile Application Development module.

## Features

- **Create booking:** search by date, start time, duration and group size, then choose from the rooms that are free and enter your name and email to book.
- **View booking:** see every booking, soonest first.
- **Manage booking:** open a booking to see its details, move it to another time or room, or cancel it.

## Booking rules

A room only appears in the search results if all of these are true:

| Rule | Detail |
|---|---|
| Not under maintenance | Rooms with `status: "maintenance"` are never shown. |
| Big enough | The room's capacity must be at least the group size. |
| Open | The booking must start and end within the room's opening hours. |
| Free | It can't overlap another booking for the same room on the same day. A booking that ends at 12:00 doesn't clash with one that starts at 12:00. |

The search itself must also follow these rules:

- **Duration:** 30 minutes to 2 hours.
- **Group size:** at least 1, and no more than the largest room (40 people).
- **Date and time:** not in the past, and ending by midnight.

These rules are in [`lib/booking-rules.ts`](lib/booking-rules.ts). They're checked again when you confirm a booking, in case the room was taken in another tab in the meantime.

## How data is stored

| Data | Where | Can the app change it? |
|---|---|---|
| Rooms | [`data/rooms.ts`](data/rooms.ts) | No, you edit the file by hand. |
| Sample bookings | [`data/sample-bookings.json`](data/sample-bookings.json) | No, these are the starting data. |
| All bookings | The browser's `localStorage`, under the key `room-bookings` | Yes. |

The first time someone opens the app, the sample bookings are copied into their browser's `localStorage`. From then on, every new booking, change and cancellation is saved there. The code for this is in [`lib/booking-store.ts`](lib/booking-store.ts).

Because there's no server-side storage, the app works on hosts such as Vercel, where a running app can't save files.

### Limitations

- **Each browser has its own bookings.** People can't see each other's bookings, so two people can book the same room at the same time. Clashes are only caught within one browser.
- **Bookings can be lost.** They disappear if the browser's site data is cleared, and they don't carry over to another browser or device.
- **No login.** Anyone using the browser can change or cancel any booking in it.
- **Checks run in the browser.** Someone could change `localStorage` in the browser's developer tools and get around the rules.

A shared database, such as Supabase, Postgres or SQLite, and a login would fix all of these. Only `lib/booking-store.ts` would need to change; the pages and rules could stay the same.

### Resetting the data

To go back to the sample bookings, delete the `room-bookings` key:

1. Open the browser's developer tools.
2. Go to **Application** (Chrome, Edge) or **Storage** (Firefox), then **Local Storage**.
3. Delete `room-bookings` and reload the page.

## Getting started

You'll need [Node.js](https://nodejs.org) 20.9 or later.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Builds the app for production. |
| `npm start` | Runs the production build. |
| `npm run lint` | Checks the code with ESLint. |

> **Windows and `&` in folder names:** the scripts in `package.json` run Next.js and ESLint through `node` directly, for example `node node_modules/next/dist/bin/next dev`. This is because a folder name with `&` in it, like `Web & Mobile`, breaks npm's usual `next` command on Windows. Tools run through `npx` can still fail in such a folder.

## Project structure

```text
app/
  page.tsx                    Main menu
  create-booking/page.tsx     Search and book
  view-booking/page.tsx       List of all bookings
  manage-booking/page.tsx     List of bookings to manage
  manage-booking/[id]/page.tsx  One booking: details, change, cancel
components/
  booking-flow.tsx            Search, choose a room, confirm (used to create and to change)
  available-rooms.tsx         The search results
  booking-list.tsx            The list of bookings
  manage-one-booking.tsx      One booking's details, change form and cancel button
  cancel-booking-button.tsx
  form-fields.tsx             InputField and SelectField
  button.tsx
  page-card.tsx               Centred card with a title and optional back link
  selections.tsx              Menu links on the main page
data/
  rooms.ts                    Rooms, capacities and opening hours
  sample-bookings.json        Starting bookings
lib/
  booking-store.ts            Reads and saves bookings in localStorage
  booking-rules.ts            Duration, group size, opening hours and clash rules
  format.ts                   Date and duration formatting
```

## Deploying to Vercel

1. Push the project to GitHub.
2. In [Vercel](https://vercel.com/new), import the repository. It's detected as a Next.js project, so the default settings work.
3. Deploy.

There are no environment variables or databases to set up.
