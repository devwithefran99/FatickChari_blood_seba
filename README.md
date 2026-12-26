# FatickChari Blood-Seba: client

A blood donation platform that connects people who need blood with donors in the same upazila.

## Run it locally

1. `npm install`
2. Copy `.env.example` to `.env` and fill in the values
3. Start the server app, then `npm run dev`

## Structure

```
src/
  app/          routes: (site) public pages, (auth) login and register, dashboard
  components/   auth, dashboard, home, layout and shared ui
  data/         districts and upazilas of Bangladesh
  lib/          auth, database, API client and helpers
  proxy.ts      sends guests on private pages to login
```

District and upazila data comes from [bangladesh-geocode](https://github.com/nuhil/bangladesh-geocode).
