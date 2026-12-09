# NWI Emergency Membership Registration

## Architecture

The emergency portal is a second static build from this repository. It serves a focused NWI membership experience from `emergency/index.html` and reuses the existing membership page and submission functions. It does not create a second database or change the membership schema.

The form uses the existing Supabase project and workflow:

1. It reads the current payment instructions from `membership_payment_settings`.
2. It inserts the application into `membership_applications` with the public anon key and existing RLS policy.
3. It uploads the applicant's JPG, PNG, or PDF receipt to the existing `membership-payment-receipts` bucket using the per-application upload token.
4. It calls `submit_membership_payment_receipt` to mark the application as awaiting payment verification.
5. It invokes the existing Supabase `send-registration-email` Edge Function.

Applications continue to appear in the existing admin dashboard. The existing duplicate constraint on email and membership year remains in force. The workflow is bank transfer plus receipt review; it does not rely on a Netlify payment callback.

## Build commands

Main site (unchanged):

```sh
npm run build
```

Emergency membership portal:

```sh
npm run build:emergency
```

The main build outputs to `dist/`. The emergency build outputs to `dist-emergency/`; it does not clean or overwrite the main build directory.

## Environment variables

Set these public build variables independently in the emergency Netlify site:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Use the values for the existing NWI Supabase project. The anon key is intended for browser use and relies on RLS. **Never put `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, or other server secrets in Netlify frontend variables.** Supabase Edge Function secrets remain configured in Supabase and are not copied to this site.

The existing local `.env` file is not committed or copied into this deployment.

## Create the separate Netlify site

Create a site from the same GitHub repository using the other Netlify account/team you selected. Confirm that the new team has its own available usage allowance; a new site under the original exhausted team would still be paused with that team.

Use these settings for the emergency site:

| Setting | Value |
| --- | --- |
| Base directory | Leave blank (repository root) |
| Package directory | `emergency` |
| Production branch | `emergency-registration` |
| Build command | `npm run build:emergency` |
| Publish directory | `dist-emergency` |

Netlify reads the site-specific configuration from `emergency/netlify.toml` when the package directory is set to `emergency`. The SPA fallback in `public/_redirects` is copied into the emergency build.

Keep the existing main Netlify site connected to its current account, production branch, and settings. Do not point its production branch at `emergency-registration`. Changes pushed only to the emergency branch then publish through the new site; merge shared application fixes into that branch when needed. The two sites share the Git repository but have separate build outputs and Supabase keys configured in their respective dashboards.

## Repository files

- `emergency/index.html` and `emergency/main.tsx`: emergency HTML and React entry point.
- `emergency/netlify.toml`: emergency site's build and publish settings.
- `src/EmergencyApp.tsx`: focused membership routes and NWI portal header.
- `vite.emergency.config.ts`: isolated Vite config and output directory.
- `src/pages/BecomeAMember.tsx`: adds an opt-in standalone presentation mode; the main site continues to use its existing shared layout.
- `package.json`: adds `build:emergency`; the default `build` script is unchanged.

## Verification

Build verification completed locally:

- `npm run build` succeeded and produced `dist/index.html`.
- `npm run build:emergency` succeeded and produced `dist-emergency/index.html` and its own assets.
- `dist-emergency/_redirects` contains the SPA fallback. `dist/` and `dist-emergency/` are separate outputs.

No live registration, email, or payment test was performed. Before opening the emergency URL to members, verify it can read payment instructions, save a registration and receipt in Supabase, send the existing notification, and show new applications in the existing admin dashboard. Do not use real member personal information or make a live payment for this verification.

The host configuration and deployment still require access to the new Netlify account. No Netlify account, site, or deployment is created by these repository changes.
