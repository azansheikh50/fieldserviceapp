# Submission Checklist

Use this checklist before submitting the MAD-2 task.

- Source code is inside `FieldServiceApp`
- App runs with `npm install` and `npx expo start`
- Demo login works
- Registration form works
- Dashboard statistics show assigned jobs
- Job list filters work
- Job details screen shows customer details and location button
- Technician can accept, reject, start, and complete jobs
- Service report form validates required fields
- Notifications screen works
- Offline local storage works through AsyncStorage
- `DATA_SCHEMA.md` included
- `FIREBASE_RULES.txt` included for optional backend setup
- Screenshots or video added by student before final submission
- APK generated with EAS Build if required

## APK Build Command

```powershell
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android --profile preview
```
