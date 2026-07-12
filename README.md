# Parking API — Training Project

A Smart Parking Management System REST API, built incrementally during
Session 3 (REST API development) and Session 4 (testing & best practices).

## Checkpoints

Each stage of the build is a git tag. If you fall behind during the live
session, run `git checkout <tag-name>` to jump to that point.

| Tag | What it covers |
|---|---|
| `step-1-server-setup` | Basic Express server, one route |
| `step-2-slots-get-post` | In-memory data store, GET/POST for slots |
| `step-3-slots-put-delete-query` | PUT/DELETE for slots, query param filtering |
| `step-4-router-refactor` | Routes split into modules, vehicles resource added |
| `step-5-error-handling-middleware` | Centralized error handling, validation, consistent status codes |
| `session4-postman-collection` | Adds Postman collection for API testing |
| `step-6a-controller-slots-read` | `getAllSlots` + `getSlotById` moved into `controllers/slotsController.js` |
| `step-6b-controller-slots-write` | `createSlot` + `updateSlot` moved into the controller |
| `step-6c-controller-slots-delete` | `deleteSlot` moved into the controller — `routes/slots.js` is now fully thin |
| `step-7a-controller-vehicles-entry` | `getAllVehicles` + `vehicleEntry` moved into `controllers/vehiclesController.js` |
| `step-7b-controller-vehicles-exit` | `vehicleExit` moved into the controller — `routes/vehicles.js` is now fully thin |

## Setup

```bash
npm install
npm run dev
```

Server runs on `http://localhost:3000`.
