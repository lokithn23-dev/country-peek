import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/App.css";

function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!code) return;

    async function fetchCountry() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `https://restcountries.com/v3.1/alpha/${code}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch country");
        }

        const data = await res.json();

        setCountry(data[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCountry();
  }, [code]);

  if (loading) {
    return <p className="page-status">Loading...</p>;
  }

  if (error) {
    return (
      <p className="page-status page-status--error">
        {error}
      </p>
    );
  }

  if (!country) return null;

  const {
    name,
    flags,
    population,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
  } = country;

  const languageList = languages
    ? Object.values(languages)
    : [];

  const currencyList = currencies
    ? Object.values(currencies).map((c) => c.name)
    : [];

  return (
    <div className="country-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="country-page__layout">
        <img
          src={flags.svg}
          alt={name.common}
          className="country-page__flag"
        />

        <div className="country-page__info">
          <h2 className="country-page__name">
            {name.common}
          </h2>

          <p className="country-page__official">
            {name.official}
          </p>

          <div className="country-page__details">
            <div>
              <p>
                <strong>Population:</strong>{" "}
                {population.toLocaleString()}
              </p>

              <p>
                <strong>Region:</strong> {region}
              </p>

              <p>
                <strong>Subregion:</strong> {subregion}
              </p>

              <p>
                <strong>Capital:</strong>{" "}
                {capital?.[0]}
              </p>
            </div>

            <div>
              <p>
                <strong>Languages:</strong>{" "}
                {languageList.join(", ")}
              </p>

              <p>
                <strong>Currencies:</strong>{" "}
                {currencyList.join(", ")}
              </p>
            </div>
          </div>

          {borders && borders.length > 0 && (
            <div className="borders">
              <h4>Border Countries:</h4>

              <div>
                {borders.map((border) => (
                  <span
                    key={border}
                    className="border-badge"
                  >
                    {border}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryPage;