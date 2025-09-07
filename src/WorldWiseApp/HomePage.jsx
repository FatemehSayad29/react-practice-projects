import { Link } from "react-router-dom";
import PageNav from "./Components/PageNav";
import styles from "./Homepage.module.css";
// import "./index.css";
import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:8001";
export default function Homepage() {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoadnig] = useState(false);

  useEffect(function () {
    async function fetchCities() {
      try {
        setIsLoadnig(true);
        const res = await fetch(`${BASE_URL}/cities`);
        const data = await res.json();
        setCities(data);
      } catch {
        alert("there was an errro fetching cities");
      } finally {
        setIsLoadnig(false);
      }
    }
    fetchCities();
  }, []);

  return (
    <main className={styles.homepage}>
      <PageNav />

      <section>
        <h1>
          You travel the world.
          <br />
          WorldWise keeps track of your adventures.
        </h1>
        <h2>
          A world map that tracks your footsteps into every city you can think
          of. Never forget your wonderful experiences, and show your friends how
          you have wandered the world.
        </h2>
        <Link to="/app" className="cta">
          Start tracking now
        </Link>
      </section>
    </main>
  );
}
