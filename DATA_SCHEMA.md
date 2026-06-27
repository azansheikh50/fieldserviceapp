# Data Schema

Use this schema if you connect the app to Firebase Firestore or Supabase.

## users

```js
{
  id: "tech-001",
  fullName: "Ahmed Field Technician",
  email: "tech@fieldservice.com",
  phone: "03001234567",
  role: "technician",
  area: "Lahore North",
  createdAt: "2026-06-24T10:00:00.000Z"
}
```

## serviceRequests

```js
{
  id: "JOB-1001",
  assignedTechnicianId: "tech-001",
  title: "AC not cooling",
  category: "Air Conditioning",
  priority: "High",
  status: "pending",
  scheduledDate: "2026-06-24",
  scheduledTime: "10:30 AM",
  description: "Customer says split AC is running but room is not cooling.",
  customer: {
    name: "Ali Khan",
    phone: "03001234567",
    email: "ali@example.com",
    address: "House 42, Model Town, Lahore",
    city: "Lahore",
    latitude: 31.5204,
    longitude: 74.3587
  },
  serviceNotes: "",
  history: [],
  reportId: null,
  createdAt: "2026-06-24T08:00:00.000Z",
  updatedAt: "2026-06-24T08:00:00.000Z"
}
```

## reports

```js
{
  id: "REP-1001",
  jobId: "JOB-1001",
  technicianId: "tech-001",
  issueDetails: "Gas leakage found near service valve.",
  actionsPerformed: "Repaired valve, refilled gas, tested cooling.",
  partsUsed: "Service valve, refrigerant gas",
  timeSpent: "2 hours",
  completionRemarks: "Unit cooling normally.",
  customerSignatureName: "Ali Khan",
  createdAt: "2026-06-24T12:30:00.000Z"
}
```

## notifications

```js
{
  id: "NOT-1001",
  technicianId: "tech-001",
  title: "New Job Assigned",
  message: "AC not cooling has been assigned to you.",
  type: "job",
  read: false,
  createdAt: "2026-06-24T08:00:00.000Z"
}
```
