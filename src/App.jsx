import { useEffect, useState } from "react";
import "./App.css";
import { getCollectionPoints, getShelters, getPickups, claimPickup } from "./api";
import CollectionPoints from "./components/CollectionPoints";
import ShelterNeeds from "./components/ShelterNeeds";
import Pickups from "./components/Pickups";

function App() {
  const [points, setPoints] = useState([]);
  const [shelters, setShelters] = useState([]);
  const [pickups, setPickups] = useState([]);
  const [volunteerName, setVolunteerName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadAll() {
    const [cp, sh, pk] = await Promise.all([
      getCollectionPoints(),
      getShelters(),
      getPickups(),
    ]);
    setPoints(cp);
    setShelters(sh);
    setPickups(pk);
    setLoading(false);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleClaim(id) {
    if (!volunteerName.trim()) {
      setMessage("Please enter your name before claiming a pickup.");
      return;
    }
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

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <Pickups
            pickups={pickups}
            points={points}
            shelters={shelters}
            onClaim={handleClaim}
          />
          <CollectionPoints points={points} />
          <ShelterNeeds shelters={shelters} />
        </>
      )}
    </div>
  );
}

export default App;