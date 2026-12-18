function CollectionPoints({ points }) {
  return (
    <section>
      <h2>Collection Points</h2>
      <div className="grid">
        {points.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>Blankets: {p.blankets}</p>
            <p>Jackets: {p.jackets}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CollectionPoints;