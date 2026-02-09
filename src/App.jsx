import { useEffect, useMemo, useState } from 'react';
import { LanguageProvider, useTranslation } from './LanguageContext.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import MedalBarChart from './MedalBarChart.jsx';
import { fetchMedalData, groupWithEU, sortEntries } from './medalData.js';
import MedalStats from './MedalStats.jsx';
import MedalTable from './MedalTable.jsx';
import Mountains from './Mountains.jsx';
import Snowfall from './Snowfall.jsx';

function AppContent() {
  const { t, lang } = useTranslation();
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

  return (
    <>
      <Snowfall />
      <div className="aurora" />
      <Mountains />
      <LanguageSwitcher />

      <div className="app-container">
        {/* Header */}
        <header className="header">
          <div className="header__rings">🏔️</div>
          <h1 className="header__title">{t('title')}</h1>
          <p className="header__subtitle">{t('subtitle')}</p>
          <hr className="header__divider" />
          <div className="header__location">
            🇮🇹 {t('location')}
          </div>
        </header>

        {/* Medal Stats with pie charts */}
        {!loading && !error && rawData && (
          <MedalStats rawData={rawData} />
        )}

        {/* Last updated */}
        {lastUpdated && (
          <div style={{ textAlign: 'center' }}>
            <span className="last-updated">
              <span className="last-updated__dot" />
              {t('updated')}: {lastUpdated.toLocaleString(lang === 'de' ? 'de-DE' : lang, {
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
          {t('dataVia')}{' '}
          <a href="https://en.wikipedia.org/wiki/2026_Winter_Olympics_medal_table" target="_blank" rel="noopener noreferrer">
            Wikipedia API
          </a>
          {' '}· {t('liveData')}
        </div>

        {/* Loading */}
        {loading && (
          <div className="loading">
            <div className="loading__spinner" />
            <div className="loading__text">{t('loading')}</div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="error">
            <div className="error__title">{t('errorTitle')}</div>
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
            {t('footerEU')}
          </p>
          <p style={{ marginTop: '0.5rem' }}>
            {t('dataSource')}:{' '}
            <a href="https://en.wikipedia.org/wiki/2026_Winter_Olympics_medal_table" target="_blank" rel="noopener noreferrer">
              Wikipedia – 2026 Winter Olympics Medal Table
            </a>
          </p>
          <p style={{ marginTop: '0.3rem' }}>
            {t('flags')}: <a href="https://flagcdn.com" target="_blank" rel="noopener noreferrer">flagcdn.com</a>
          </p>
        </footer>
      </div>
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
