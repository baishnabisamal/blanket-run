function Pickups({ pickups, points, shelters, onClaim, claimingId }) {
  const pointName = (id) => points.find((p) => p.id === id)?.name || id;
  const shelterName = (id) => shelters.find((s) => s.id === id)?.name || id;

  return (
    <section>
      <h2>Pickups</h2>
      {pickups.length === 0 ? (
        <p className="empty">No pickups yet. Check back soon.</p>
      ) : (
        <div className="grid">
          {pickups.map((p) => (
            <div className="card" key={p.id}>
              <h3>
                {pointName(p.from)} → {shelterName(p.to)}
              </h3>
              <p>
                {p.items.blankets} blankets, {p.items.jackets} jackets
              </p>
                            {p.status === "open" ? (
                <button
                  className="secondary"
                  onClick={() => onClaim(p.id)}
                  disabled={claimingId !== null}
                >
                  {claimingId === p.id ? "Claiming..." : "Claim"}
                </button>
              ) : p.status === "needs_review" ? (
                <p className="review">
                  Needs review: the shelter changed its request. Claimed by {p.claimedBy}
                </p>
              ) : (
                <p className="claimed">Claimed by {p.claimedBy}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Pickups;