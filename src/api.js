import { collectionPoints, shelters, pickups } from "./mockData";

// Local copy so claims can change state while the app runs
let pickupState = pickups.map((p) => ({ ...p }));

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function getCollectionPoints() {
  await delay();
  return collectionPoints;
}

export async function getShelters() {
  await delay();
  return shelters;
}

export async function getPickups() {
  await delay();
  return pickupState.map((p) => ({ ...p }));
}

export async function claimPickup(id, volunteerName) {
  await delay();
  const pickup = pickupState.find((p) => p.id === id);
  if (!pickup) return { ok: false, reason: "not_found" };
  if (pickup.status !== "open") {
    return { ok: false, reason: "already_claimed", claimedBy: pickup.claimedBy };
  }
  pickup.status = "claimed";
  pickup.claimedBy = volunteerName;
  return { ok: true };
}