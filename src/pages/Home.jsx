import { useState, useEffect } from "react";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

function Home() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Region filter state
  const [region, setRegion] = useState("All");

  // Sort state
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setCountries([]);
      return;
    }

    async function fetchCountries() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://restcountries.com/v3.1/name/${query}`
        );

        if (!response.ok) {
          throw new Error("Countries not found");
        }

        const data = await response.json();

        setCountries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();
  }, [query]);

  // Derived filtered + sorted data
  const displayed = [...countries]
    .filter(
      (country) =>
        region === "All" ||
        country.region === region
    )
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(
          b.name.common
        );
      }

      if (sortBy === "population") {
        return b.population - a.population;
      }

      return 0;
    });

  return (
    <main className="home">
      <SearchBar
        query={query}
        onQueryChange={setQuery}
      />

      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {!loading &&
        !error &&
        countries.length === 0 && (
          <p>Search for countries to begin.</p>
        )}

      <section className="cards-grid">
        {displayed.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </section>
    </main>
  );
}

export default Home;