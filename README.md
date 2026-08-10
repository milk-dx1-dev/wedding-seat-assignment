# Pakwan & Kantawat Wedding Seat Assignment

Responsive React + TypeScript wedding seat assignment app using a local JSON file as the single source of truth.

## Data Source

All guest names, chairs, and table assignments live in:

`src/data/wedding-data.json`

If you want to update the guest list from Google Forms before the event, replace the contents of that file and deploy again.

## Local Development

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm run dev
```

Open:

```bash
http://localhost:5173
```

## Local Preview

Build and preview the production version:

```bash
npm run build
npm start
```

## Deploy with SWA CLI

This project is configured for Azure Static Web Apps with `swa-cli.config.json`.

Deploy from your machine:

```bash
npm run build
npm run swa:deploy
```

For a safe test run:

```bash
npm run swa:deploy:dry
```

Authentication options:

- `npx swa login`
- or set `SWA_CLI_DEPLOYMENT_TOKEN` from Azure Portal > Static Web App > Manage deployment token

## Deploy from GitHub

The repository also includes a frontend-only workflow in `.github/workflows/azure-static-web-apps.yml`.
