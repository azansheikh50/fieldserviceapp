# Field Service Manager

React Native / Expo mobile app for the MAD-2 Field Service Management task.

The app includes:

- Technician login, registration, logout, and password reset demo flow
- Dashboard with assigned, pending, in-progress, completed, and rejected jobs
- Job list with status filters
- Job details with customer contact, location, notes, and service history
- Job accept, reject, start, and complete flow
- Service report creation
- Notification center
- Offline-first local storage using AsyncStorage

## How To Open In VS Code

Open PowerShell:

```powershell
cd "C:\Users\Azan Sheikh\Documents\Codex\2026-06-21\files-mentioned-by-the-user-mad\outputs\FieldServiceApp"
code .
```

## Install Packages

Inside VS Code terminal:

```powershell
npm install
```

Check Expo package compatibility:

```powershell
npx expo install --check
```

## Run App

```powershell
npx expo start -c
```

Then:

- Press `a` for Android emulator, or
- Scan QR code with Expo Go on mobile.
- Press `w` for web preview.

If the app keeps refreshing, stop Expo with `Ctrl + C`, then run:

```powershell
npx expo start -c
```

Do not run `npm audit fix --force` for this assignment app because it can install breaking package versions.

## Demo Login

```text
Email: tech@fieldservice.com
Password: 123456
```

You can also register a new technician account from the login screen.

## Folder Structure

```text
FieldServiceApp/
  App.js
  app.json
  package.json
  src/
    components/
    config/
    context/
    data/
    screens/
    services/
    theme/
```

## Important Note

This is a complete working local/offline app. For production, connect the same data shape to Firebase, Supabase, or your backend API. Do not store plain text passwords in a real app.

## Optional Firebase Files

- `DATA_SCHEMA.md` shows the database structure.
- `FIREBASE_RULES.txt` gives secure Firestore rules.
- `src/config/firebase.example.js` is a placeholder if you later connect Firebase.

## Build APK

After testing the app:

```powershell
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android --profile preview
```
