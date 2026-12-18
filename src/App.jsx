import { useEffect, useState } from "react";
import "./App.css";
import {
  getCollectionPoints,
  getShelters,
  getPickups,
  claimPickup,
  simulateOtherClaim,
  updateShelterNeeds,
} from "./api";
import CollectionPoints from "./components/CollectionPoints";
import ShelterNeeds from "./components/ShelterNeeds";
import Pickups from "./components/Pickups";

function App() {
  const [points, setPoints] = useState([]);
  const [shelters, setShelters] = useState([]);
  const [pickups, setPickups] = useState([]);
  const [volunteerName, setVolunteerName] = useState("");
  const [message, setMessage] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [claimingId, setClaimingId] = useState(null);

  async function loadAll() {
    try {
      const [cp, sh, pk] = await Promise.all([
        getCollectionPoints(),
        getShelters(),
        getPickups(),
      ]);
      setPoints(cp);
      setShelters(sh);
      setPickups(pk);
      setLoadError("");
    } catch (err) {
      console.error(err);
      setLoadError("Could not load data. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleClaim(id) {
    setInfo("");
    if (!volunteerName.trim()) {
      setMessage("Please enter your name before claiming a pickup.");
      return;
    }
    setClaimingId(id);
    try {
      const result = await claimPickup(id, volunteerName.trim());
      if (!result.ok) {
        if (result.reason === "already_claimed") {
          setMessage(`Someone else just claimed this bundle (${result.claimedBy}).`);
        } else {
          setMessage("Something went wrong. Please try again.");
        }
      } else {
        setMessage("");
      }
    } catch (err) {
      console.error(err);
      setMessage("Network problem. Your claim was not saved. Please try again.");
    } finally {
      setClaimingId(null);
    }
    await loadAll();
  }

  async function handleSimulateConflict() {
    const target = pickups.find((p) => p.status === "open");
    if (!target) {
      setInfo("No open pickups left to test with.");
      return;
    }
    try {
      await simulateOtherClaim(target.id);
    } catch (err) {
      console.error(err);
      setMessage("Could not run the demo. Please try again.");
      return;
    }
    const from = points.find((p) => p.id === target.from)?.name || target.from;
    const to = shelters.find((s) => s.id === target.to)?.name || target.to;
    setMessage("");
    setInfo(
      `Another volunteer just claimed "${from} → ${to}" in the background. Your screen still shows it as open. Click Claim on it to see the conflict message.`
    );
  }

  async function handleUpdateNeeds(id, needs) {
    try {
      const result = await updateShelterNeeds(id, needs);
      if (result && result.ok === false) {
        setInfo("");
        setMessage("Could not update the request. Please try again.");
        return;
      }
    } catch (err) {
      console.error(err);
      setInfo("");
      setMessage("Network problem. The request was not updated.");
      return;
    }
    const name = shelters.find((s) => s.id === id)?.name || id;
    setMessage("");
    setInfo(`${name} updated its request. Pickups and the summary have been refreshed.`);
    await loadAll();
  }

  return (
    <div className="app">
      <h1>Blanket Run</h1>

      <div className="name-box">
        <label>
          Your name:
          <input
            value={volunteerName}
            onChange={(e) => setVolunteerName(e.target.value)}
            placeholder="e.g. Baishnabi"
          />
        </label>
      </div>

      {message && <div className="banner">{message}</div>}
      {info && <div className="info">{info}</div>}

      <div className="demo-box">
        <button className="secondary" onClick={handleSimulateConflict}>
          Demo: simulate another volunteer
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : loadError ? (
        <div className="banner">
          {loadError}{" "}
          <button onClick={loadAll}>Retry</button>
        </div>
      ) : (
        <>
          <Pickups
            pickups={pickups}
            points={points}
            shelters={shelters}
            onClaim={handleClaim}
            claimingId={claimingId}
          />
          <CollectionPoints points={points} />
          <ShelterNeeds
            shelters={shelters}
            pickups={pickups}
            onUpdate={handleUpdateNeeds}
          />
        </>
      )}
    </div>
  );
}

export default App;