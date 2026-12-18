function ShelterNeeds({ shelters }) {
  return (
    <section>
      <h2>Shelter Needs</h2>
      <div className="grid">
        {shelters.map((s) => (
          <div className="card" key={s.id}>
            <h3>{s.name}</h3>
            <p>Needs blankets: {s.needs.blankets}</p>
            <p>Needs jackets: {s.needs.jackets}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShelterNeeds;