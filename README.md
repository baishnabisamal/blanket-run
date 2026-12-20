# Blanket Run

Help a volunteer group turn a pile of donated blankets and jackets into useful deliveries.

- **Live app:** https://blanket-run-jw9jro.amplify.app
- **GitHub repo:** https://github.com/baishnabisamal/blanket-run

## What it does

Blanket Run shows what each collection point has, what nearby shelters have asked for, and which pickups volunteers have claimed. It solves the brief's two hard parts:

1. **Two volunteers claim the same bundle.** Only one claim succeeds. The other volunteer sees a clear conflict message.
2. **A shelter's needs change mid-route.** Pickups already claimed for that shelter are flagged **Needs review**, so the volunteer sees the change.

## Features

- Collection points list with blanket and jacket stock
- Shelter needs with "Claimed so far" and "Still needed" summary
- Pickups list with a Claim button
- Double-claim protection with a red conflict banner
- Shelter "Change request" form that flags claimed pickups as "Needs review"
- Loading, error and empty states
- Demo button ("simulate another volunteer") to show the conflict on its own

## Architecture

```mermaid
flowchart LR
  B[Browser] --> A[AWS Amplify<br/>React + Vite]
  A --> G[Amazon API Gateway<br/>REST]
  G --> L[AWS Lambda<br/>Python, 5 functions]
  L --> D[(Amazon DynamoDB<br/>collection points, shelters, pickups)]
```

| Layer | Service |
|---|---|
| Frontend | React + Vite on AWS Amplify (auto-deploys on every push to `main`) |
| API | Amazon API Gateway (REST) |
| Compute | AWS Lambda (Python), 5 functions |
| Database | Amazon DynamoDB, 3 tables |
| Backend deploy | AWS SAM (`template.yaml`) |

Region: `ap-southeast-2` (Sydney).

| Method | Path | Purpose |
|---|---|---|
| GET | `/collection-points` | List collection points |
| GET | `/shelters` | List shelters and their needs |
| GET | `/pickups` | All pickups, any status |
| GET | `/pickups/open` | Open pickups only |
| POST | `/pickups/{id}/claim` | Body: `claimedBy`, `version` |
| PUT | `/shelters/{id}/needs` | Body: `needs: [{itemType, quantity}]` |

## How the hard parts work

**Double claim.** Each pickup has a `version` number. The claim Lambda performs a DynamoDB conditional write that succeeds only if `status` is `open` **and** `version` matches. If another volunteer got there first, DynamoDB rejects the write, the API returns HTTP `409`, and the app shows the conflict banner. This holds even for simultaneous requests.

**Shelter changes mid-route.** The update Lambda saves the new needs, finds every pickup for that shelter with status `claimed`, and sets it to `needs_review`. The app shows these as yellow cards and a message says how many were flagged.


## Known limitations

- No login: volunteers type a name
- No map or route optimization (not required by the brief)
- A shelter needs update replaces the whole needs list; only blankets and jackets are editable in the UI
- No real-time push: the page refreshes after each action

## Team

Built for AWS Winter Hacks.
