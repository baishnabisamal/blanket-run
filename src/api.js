const BASE = import.meta.env.VITE_API_URL;

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

// Accept either [..] or { items: [..] } style responses
function asList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.items)) return data.items;
  if (Array.isArray(data.Items)) return data.Items;
  return [];
}

function normalizePoint(p) {
  return {
    id: p.id ?? p.collectionPointId,
    name: p.name,
    blankets: Number(p.blankets ?? p.items?.blankets ?? 0),
    jackets: Number(p.jackets ?? p.items?.jackets ?? 0),
  };
}



function normalizeShelter(s) {
  return {
    id: s.id ?? s.shelterId,
    name: s.name,
    needs: itemsToCounts(s.needs ?? s.items ?? s),
  };
}

function itemsToCounts(items) {
  const counts = { blankets: 0, jackets: 0 };
  if (Array.isArray(items)) {
    for (const it of items) {
      const type = String(it.itemType || "").toLowerCase();
      const qty = Number(it.quantity) || 0;
      if (type.startsWith("blanket")) counts.blankets += qty;
      if (type.startsWith("jacket")) counts.jackets += qty;
    }
  } else if (items && typeof items === "object") {
    counts.blankets = Number(items.blankets) || 0;
    counts.jackets = Number(items.jackets) || 0;
  }
  return counts;
}

function normalizePickup(p) {
  return {
    id: p.id,
    from: p.collectionPointId ?? p.from,
    to: p.shelterId ?? p.to,
    items: itemsToCounts(p.items),
    status: p.status ?? "open",
    claimedBy: p.claimedBy ?? null,
    version: Number(p.version ?? 1),
  };
}

export async function getCollectionPoints() {
  const { status, data } = await request("/collection-points");
  if (status !== 200) throw new Error("collection-points failed");
  return asList(data).map(normalizePoint);
}

export async function getShelters() {
  const { status, data } = await request("/shelters");
  if (status !== 200) throw new Error("shelters failed");
  return asList(data).map(normalizeShelter).filter((s) => s.name);
}

export async function getPickups() {
  const { status, data } = await request("/pickups");
  if (status !== 200) throw new Error("pickups failed");
  return asList(data).map(normalizePickup).filter((p) => p.from && p.to);
}

export async function claimPickup(id, volunteerName, version) {
  const { status, data } = await request(`/pickups/${id}/claim`, {
    method: "POST",
    body: JSON.stringify({ claimedBy: volunteerName, version: Number(version) }),
  });
  if (status === 200) return { ok: true };
  if (status === 409) {
    return { ok: false, reason: "already_claimed", claimedBy: "another volunteer" };
  }
  if (status === 404) return { ok: false, reason: "not_found" };
  return { ok: false, reason: "error" };
}

// Demo helper: makes a real claim as a second person
export async function simulateOtherClaim(id, version) {
  await claimPickup(id, "Ravi (another volunteer)", version);
}

export async function updateShelterNeeds(id, needs) {
  const { status, data } = await request(`/shelters/${id}/needs`, {
    method: "PUT",
    body: JSON.stringify({
      needs: [
        { itemType: "blanket", quantity: Number(needs.blankets) || 0 },
        { itemType: "jacket", quantity: Number(needs.jackets) || 0 },
      ],
    }),
  });
  return { ok: status === 200, flagged: data.flaggedPickups || [] };
}
