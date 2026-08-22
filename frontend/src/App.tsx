import { useEffect, useMemo, useState } from "react";
import { getAllCountries, getCountriesByRegion, searchCountries } from "./api";
import type { Country, Region } from "./types";

const regions: Array<{ value: Region; label: string }> = [
  { value: "Africa", label: "Africa" },
  { value: "Americas", label: "Americas" },
  { value: "Antarctic", label: "Antarctica" },
  { value: "Asia", label: "Asia" },
  { value: "Europe", label: "Europe" },
  { value: "Oceania", label: "Oceania" },
];

const formatPopulation = (population: number) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(population);

function CountryCard({ country }: { country: Country }) {
  const capital = country.capital.length ? country.capital.join(", ") : "—";
  const languages = country.languages.length ? country.languages.slice(0, 2).join(", ") : "—";

  return (
    <article className="country-card">
      <div className="flag" aria-hidden="true">{country.flagEmoji || "🏳️"}</div>
      <div className="country-content">
        <div className="country-heading">
          <div>
            <h2>{country.name.common}</h2>
            <p>{country.codes.alpha3}</p>
          </div>
          <span className="region-badge">{country.region}</span>
        </div>
        <dl>
          <div><dt>Capital</dt><dd>{capital}</dd></div>
          <div><dt>Population</dt><dd>{formatPopulation(country.population)}</dd></div>
          <div><dt>Languages</dt><dd>{languages}</dd></div>
        </dl>
      </div>
    </article>
  );
}

export default function App() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState<Region | "">("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCountries = async (query = "", selectedRegion: Region | "" = "") => {
    setLoading(true);
    setError("");
    try {
      const result = query.trim()
        ? await searchCountries(query.trim())
        : selectedRegion
          ? await getCountriesByRegion(selectedRegion)
          : await getAllCountries();
      setCountries(selectedRegion && query.trim()
        ? result.countries.filter((country) => country.region === selectedRegion)
        : result.countries);
    } catch (requestError) {
      setCountries([]);
      setError(requestError instanceof Error ? requestError.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => { void fetchCountries(search, region); }, 350);
    return () => window.clearTimeout(timer);
  }, [search, region]);

  const activeFilter = useMemo(() => {
    if (search.trim()) return `Results for “${search.trim()}”`;
    if (region) return `${regions.find((item) => item.value === region)?.label} countries`;
    return "All countries";
  }, [search, region]);

  const resetFilters = () => {
    setSearch("");
    setRegion("");
  };

  return (
    <main>
      <section className="hero">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Atlas home"><span>✦</span> atlas</a>
          <span className="nav-note">Country explorer</span>
        </nav>
        <div className="hero-copy" id="top">
          <p className="eyebrow">Explore the world</p>
          <h1>Every country,<br /><em>within reach.</em></h1>
          <p className="hero-description">Browse places, people, and cultures from every corner of the globe.</p>
        </div>
        <div className="orb orb-one" /><div className="orb orb-two" />
      </section>

      <section className="explorer" aria-label="Country search">
        <div className="controls">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search for a country..." />
          </label>
          <label className="select-box">
            <span className="sr-only">Filter by region</span>
            <select value={region} onChange={(event) => setRegion(event.target.value as Region | "")}> 
              <option value="">Filter by region</option>
              {regions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </select>
          </label>
        </div>

        <div className="results-head">
          <div><p className="eyebrow dark">Discover</p><h2>{activeFilter}</h2></div>
          {!loading && !error && <p className="count">{countries.length} {countries.length === 1 ? "country" : "countries"}</p>}
        </div>

        {loading && <div className="status"><span className="loader" /> Loading countries…</div>}
        {error && <div className="status error"><strong>Unable to connect.</strong><span>{error}</span><button onClick={() => void fetchCountries(search, region)}>Try again</button></div>}
        {!loading && !error && countries.length === 0 && <div className="status empty"><span>⌁</span><strong>No countries found</strong><p>Try a different name or clear your filters.</p><button onClick={resetFilters}>Clear filters</button></div>}
        {!loading && !error && countries.length > 0 && <div className="country-grid">
          {countries.map((country) => <CountryCard key={country.codes.alpha3} country={country} />)}
        </div>}
      </section>
    </main>
  );
}
