import { useEffect, useMemo, useState } from 'react';
import MedalBarChart from './MedalBarChart.jsx';
import MedalTable from './MedalTable.jsx';
import Mountains from './Mountains.jsx';
import Snowfall from './Snowfall.jsx';
import { fetchMedalData, groupWithEU, sortEntries } from './medalData.js';

export default function App() {
  const [rawData, setRawData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('gold');
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    fetchMedalData()
      .then(data => {
        setRawData(data);
        setLastUpdated(new Date());
        setLoading(false);
      })
      .catch(err => {
        console.error('Fehler beim Laden:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Group EU countries and sort
  const tableData = useMemo(() => {
    if (!rawData) return [];
    const grouped = groupWithEU(rawData);
    return sortEntries(grouped, sortBy);
  }, [rawData, sortBy]);

  // Stats
  const stats = useMemo(() => {
    if (!rawData) return { countries: 0, totalMedals: 0, goldMedals: 0, events: 116 };
    return {
      countries: rawData.length,
      totalMedals: rawData.reduce((s, e) => s + e.total, 0),
      goldMedals: rawData.reduce((s, e) => s + e.gold, 0),
      events: 116,
    };
  }, [rawData]);

  return (
    <>
      <Snowfall />
      <div className="aurora" />
      <Mountains />

      <div className="app-container">
        {/* Header */}
        <header className="header">
          <div className="header__rings">🏔️</div>
          <h1 className="header__title">Medaillenspiegel</h1>
          <p className="header__subtitle">Olympische Winterspiele 2026</p>
          <hr className="header__divider" />
          <div className="header__location">
            🇮🇹 Milano &amp; Cortina d&apos;Ampezzo · 6.–22. Februar 2026
          </div>
        </header>

        {/* Stats */}
        {!loading && !error && (
          <div className="stats-bar">
            <div className="stat-card">
              <div className="stat-card__value">{stats.countries}</div>
              <div className="stat-card__label">Nationen</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">{stats.goldMedals}</div>
              <div className="stat-card__label">Gold vergeben</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">{stats.totalMedals}</div>
              <div className="stat-card__label">Medaillen gesamt</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">{stats.events}</div>
              <div className="stat-card__label">Wettbewerbe</div>
            </div>
          </div>
        )}

        {/* Last updated */}
        {lastUpdated && (
          <div style={{ textAlign: 'center' }}>
            <span className="last-updated">
              <span className="last-updated__dot" />
              Aktualisiert: {lastUpdated.toLocaleString('de-DE', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        )}

        {/* Data source */}
        <div className="data-source">
          Daten via{' '}
          <a href="https://en.wikipedia.org/wiki/2026_Winter_Olympics_medal_table" target="_blank" rel="noopener noreferrer">
            Wikipedia API
          </a>
          {' '}· Live-Daten vom IOC
        </div>

        {/* Loading */}
        {loading && (
          <div className="loading">
            <div className="loading__spinner" />
            <div className="loading__text">Lade Medaillenspiegel von Wikipedia…</div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="error">
            <div className="error__title">⚠️ Fehler beim Laden</div>
            <div className="error__message">{error}</div>
          </div>
        )}

        {/* Bar Chart */}
        {!loading && !error && tableData.length > 0 && (
          <MedalBarChart entries={tableData} />
        )}

        {/* Medal Table */}
        {!loading && !error && tableData.length > 0 && (
          <MedalTable
            entries={tableData}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        )}

        {/* Footer */}
        <footer className="footer">
          <p>
            EU-Staaten werden unter der 🇪🇺 EU-Flagge zusammengefasst · Zum Aufklappen anklicken
          </p>
          <p style={{ marginTop: '0.5rem' }}>
            Datenquelle:{' '}
            <a href="https://en.wikipedia.org/wiki/2026_Winter_Olympics_medal_table" target="_blank" rel="noopener noreferrer">
              Wikipedia – 2026 Winter Olympics Medal Table
            </a>
          </p>
          <p style={{ marginTop: '0.3rem' }}>
            Flaggen: <a href="https://flagcdn.com" target="_blank" rel="noopener noreferrer">flagcdn.com</a>
          </p>
        </footer>
      </div>
    </>
  );
}
