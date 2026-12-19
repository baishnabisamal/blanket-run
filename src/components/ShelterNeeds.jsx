import { useState } from "react";

function ShelterNeeds({ shelters, pickups, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [blankets, setBlankets] = useState(0);
  const [jackets, setJackets] = useState(0);

  function startEdit(s) {
    setEditingId(s.id);
    setBlankets(s.needs.blankets);
    setJackets(s.needs.jackets);
  }

  async function save(id) {
    await onUpdate(id, {
      blankets: Number(blankets) || 0,
      jackets: Number(jackets) || 0,
    });
    setEditingId(null);
  }

  function covered(shelterId) {
    const claimed = pickups.filter(
      (p) => p.to === shelterId && (p.status === "claimed" || p.status === "needs_review")
    );
    return {
      blankets: claimed.reduce((sum, p) => sum + (p.items.blankets || 0), 0),
      jackets: claimed.reduce((sum, p) => sum + (p.items.jackets || 0), 0),
    };
  }

  return (
    <section>
      <h2>Shelter Needs</h2>
      <div className="grid">
        {shelters.map((s) => {
          const c = covered(s.id);
          const stillBlankets = Math.max(s.needs.blankets - c.blankets, 0);
          const stillJackets = Math.max(s.needs.jackets - c.jackets, 0);
          const done = stillBlankets === 0 && stillJackets === 0;

          return (
            <div className="card" key={s.id}>
              <h3>{s.name}</h3>
              <p>Needs: {s.needs.blankets} blankets, {s.needs.jackets} jackets</p>
              <p>Claimed so far: {c.blankets} blankets, {c.jackets} jackets</p>
              <p className={done ? "claimed" : "still"}>
                {done
                  ? "Fully covered"
                  : `Still needed: ${stillBlankets} blankets, ${stillJackets} jackets`}
              </p>

              {editingId === s.id ? (
                <div className="edit-box">
                  <label>
                    Blankets
                    <input
                      type="number"
                      min="0"
                      value={blankets}
                      onChange={(e) => setBlankets(e.target.value)}
                    />
                  </label>
                  <label>
                    Jackets
                    <input
                      type="number"
                      min="0"
                      value={jackets}
                      onChange={(e) => setJackets(e.target.value)}
                    />
                  </label>
                  <button onClick={() => save(s.id)}>Save</button>{" "}
                  <button className="secondary" onClick={() => setEditingId(null)}>
                    Cancel
                  </button>
                </div>
              ) : (
                <button className="secondary" onClick={() => startEdit(s)}>
                  Change request
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ShelterNeeds;