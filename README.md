# Agro Pulse AI

A responsive static marketing site and interactive field simulator built with HTML, CSS and vanilla JavaScript. No build step or runtime dependencies are required.

## Run locally

Open `index.html` directly, or serve this directory with any static web server. The interactive field simulator and sample leaf check run against explicit local demo responses by default.

## Azure Static Web Apps

Deploy this directory as the app artifact (no app build command; app location `/`, output location `/`). `staticwebapp.config.json` provides the SPA navigation fallback.

## API integration

`api.js` isolates the endpoint wiring for:

- `POST /api/ai-scan` — field scan and irrigation recommendation
- `POST /api/leaf-vision` — leaf image analysis
- `GET /api/telemetry` — telemetry feed

Set `DEMO_MODE` to `false` in `api.js` after the Azure Functions endpoints are deployed. Add the endpoints in a sibling `api/` directory or configure the appropriate linked Azure Functions backend. The browser-only demo leaf checker uses the uploaded file name as a deterministic sample response; it does not upload the image to a service.

Farm photography and web fonts load from external providers. Replace those URLs with locally hosted, licensed assets for an offline or fully self-contained deployment.
