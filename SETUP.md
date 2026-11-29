# MIKETOWN Auto Finder setup

GitHub Pages serves the `docs/` directory from `main`. The static site requires no build. Run `python3 -m http.server 8000 --directory docs` for a local preview.

## Firebase handoff

1. Create or select a Firebase project and register a Web app. Add `miketown-ffbgm.github.io` to Firebase Authentication's authorized domains and enable the intended sign-in provider.
2. Create Firestore in locked mode and deploy `firestore.rules`. The starter rules restrict each watchlist to its signed-in owner. Test cross-account denial and anonymous denial with the Firebase emulator before production use.
3. Initialize the Firebase Web SDK in the frontend with the project's public Web app config. Wire the signed-in user's watchlist to `users/{uid}/watchlist/{listingId}`, with `savedAt` set using a Firestore server timestamp. Keep purchase notes and account preferences behind owner-scoped rules before adding either feature.
4. Connect a trusted import service outside GitHub Pages. Keep service-account credentials, source credentials, raw private records, and internal logs in the backend. Publish only approved listing fields and source status for the frontend to read.
5. Have the import service supply a source state and last successful import time. Before calculating price reductions and trend charts, store verified listing snapshots. Retain the last successful timestamp when the latest import fails.

The current site ships with disconnected source states and no listing records. Firebase configuration, SDK wiring, the Admin access flow, and inventory ingestion are pending. The included rules are a starting point and are outside the published Pages directory.
