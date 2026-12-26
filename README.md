# FatickChari Blood-Seba

A blood donation platform that connects people who need blood with registered donors in the same upazila, across Bangladesh.

- **Live site:** https://fatickchari-blood-seba.vercel.app
- **Server code:** https://github.com/devwithefran99/Blood_Seba_Server

## Purpose

When someone needs blood, their family usually has to call around and post on social media. This site keeps donors, their blood group and their area in one place, so a request reaches people who live nearby.

## Key features

- **Register and log in** with email, blood group, district and upazila. A reload keeps the user logged in on every private page.
- **Search donors** by blood group and area. On the home page a map of all 64 districts picks the district. Results have their own link, so they can be shared.
- **Compatibility and waiting time:** check which groups a patient can receive, and when a donor can give again.
- **Donation requests:** post, edit, cancel, and follow each one from pending to done. Donors confirm with one click.
- **Three dashboards:**
  - Donors manage their own requests.
  - Volunteers see all requests and update their status.
  - Admins manage users, roles and every request.
- **Request chart** on the admin dashboard with daily, weekly and monthly views.
- **Funding** with Stripe, and a list of everyone who gave.
- **AI assistant** for questions about eligibility, preparation, the donation itself and aftercare. It sends people to a doctor for anything about their own health.
- Works on phones, tablets and desktops.

## Built with

Next.js (App Router), TypeScript, Tailwind CSS, daisyUI, Better Auth, MongoDB and an Express API.

## npm packages

| Package | Used for |
| --- | --- |
| `better-auth`, `@better-auth/mongo-adapter` | Accounts, sessions and JWT |
| `mongodb` | Database for accounts |
| `@tanstack/react-query` | Loading and refreshing data |
| `react-hook-form` | Forms |
| `zod` | Checking input |
| `framer-motion` | Assistant panel animation |
| `sonner` | Notifications |
| `lucide-react` | Icons |
| `daisyui`, `tailwindcss` | Styling |
| `@fontsource-variable/anek-bangla`, `@fontsource/hind-siliguri` | Fonts |

## Run it locally

1. `npm install`
2. Copy `.env.example` to `.env` and fill in the values
3. Start the server app, then `npm run dev`

## Structure

```
src/
  app/          routes: (site) public pages and funding, (auth) login and register, dashboard
  components/   one folder per feature, and shared parts in ui
  data/         districts, upazilas and map shapes of Bangladesh
  hooks/        shared React hooks
  lib/          auth, database, API client and helpers
  proxy.ts      sends guests on private pages to login
```

## Data

- District and upazila names: [bangladesh-geocode](https://github.com/nuhil/bangladesh-geocode)
- Map shapes: [geoBoundaries](https://www.geoboundaries.org), CC BY 4.0, from the Bangladesh Bureau of Statistics. The upazila shapes were merged into districts and simplified.
