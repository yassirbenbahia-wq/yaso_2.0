# YASO (Phase 1)

## Install and run (Node LTS)
    sh setup.sh
    cp .env.example .env
    npx expo start -c
Open in Expo Go or an Android emulator. If Expo Go rejects the SDK version, use `npm run android`.

## Check
    npm run typecheck && npm run lint && npm run doctor

## Supabase
1. Create a project at supabase.com.
2. Put the project URL and anon (public) key in `.env`. Never use the service-role key.
3. Run `supabase/migrations/0001_profiles.sql` in the SQL editor.
4. Keep email confirmation on.

## Android build
    npm install -g eas-cli
    eas login
    eas build -p android --profile preview
The first run creates `eas.json`; set `"android": {"buildType": "apk"}` in the preview profile for an installable APK.
Add the two Supabase variables to your EAS environment too.

## GitHub
    git init && git add . && git commit -m "Phase 1"
    git remote add origin <your-repo-url> && git push -u origin HEAD

## Not done yet
Email confirmation and password reset deep links, Google Sign-In, logout and session-guarded routes,
feeds, uploads, stories, messages, toasts, modals, skeletons, automated tests.
