import { useState } from 'react';
import { useTranslation } from './LanguageContext';
import { getFlagUrl } from './medalData';

function BarRow({ entry, maxTotal, isChild }) {
  const { t, countryName } = useTranslation();
  const goldWidth = (entry.gold / maxTotal) * 100;
  const silverWidth = (entry.silver / maxTotal) * 100;
  const bronzeWidth = (entry.bronze / maxTotal) * 100;
  const displayName = entry.isEUGroup ? t('euName') : countryName(entry.code);

  return (
    <div className={`bar-chart__row ${entry.isEUGroup ? 'bar-chart__row--eu' : ''} ${isChild ? 'bar-chart__row--eu-child' : ''}`}>
      <div className="bar-chart__label">
        {entry.isEUGroup ? (
          <span className="bar-chart__flag-eu" role="img" aria-label="EU">🇪🇺</span>
        ) : (
          getFlagUrl(entry.code) ? (
            <img
              className="bar-chart__flag"
              src={getFlagUrl(entry.code)}
              alt={displayName}
              loading="lazy"
            />
          ) : (
            <span className="bar-chart__flag" />
          )
        )}
        <span className="bar-chart__name">{displayName}</span>
      </div>
      <div className="bar-chart__bars">
        <div className="bar-chart__track">
          {entry.gold > 0 && (
            <div
              className="bar-chart__segment bar-chart__segment--gold"
              style={{ width: `${goldWidth}%` }}
              title={`${entry.gold} ${t('gold')}`}
            >
              {entry.gold >= 1 && <span className="bar-chart__seg-label">{entry.gold}</span>}
            </div>
          )}
          {entry.silver > 0 && (
            <div
              className="bar-chart__segment bar-chart__segment--silver"
              style={{ width: `${silverWidth}%` }}
              title={`${entry.silver} ${t('silver')}`}
            >
              {entry.silver >= 1 && <span className="bar-chart__seg-label">{entry.silver}</span>}
            </div>
          )}
          {entry.bronze > 0 && (
            <div
              className="bar-chart__segment bar-chart__segment--bronze"
              style={{ width: `${bronzeWidth}%` }}
              title={`${entry.bronze} ${t('bronze')}`}
            >
              {entry.bronze >= 1 && <span className="bar-chart__seg-label">{entry.bronze}</span>}
            </div>
          )}
        </div>
        <span className="bar-chart__total">{entry.total}</span>
      </div>
    </div>
  );
}

export default function MedalBarChart({ entries }) {
  const { t, countryName } = useTranslation();
  const [euOpen, setEUOpen] = useState(false);
  // Sort by total medals descending
  const sorted = [...entries].sort((a, b) => b.total - a.total);
  // Find the max total for scaling
  const maxTotal = Math.max(...sorted.map(e => e.total), 1);

  return (
    <div className="bar-chart">
      <h2 className="bar-chart__title">{t('chartTitle')}</h2>
      <div className="bar-chart__container">
        {sorted.map(entry => (
          <div key={entry.code}>
            <div
              onClick={entry.isEUGroup ? () => setEUOpen(!euOpen) : undefined}
              style={entry.isEUGroup ? { cursor: 'pointer' } : undefined}
              title={entry.isEUGroup ? t('clickToExpand') : undefined}
            >
              <BarRow entry={{ ...entry, _open: euOpen }} maxTotal={maxTotal} />
            </div>
            {entry.isEUGroup && euOpen && (
              <div className="bar-chart__eu-children">
                {[...entry.children]
                  .sort((a, b) => b.total - a.total)
                  .filter(c => c.total > 0)
                  .map(child => (
                    <BarRow key={child.code} entry={child} maxTotal={maxTotal} isChild />
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="bar-chart__legend">
        <span className="bar-chart__legend-item">
          <span className="bar-chart__legend-dot bar-chart__legend-dot--gold" />{t('gold')}
        </span>
        <span className="bar-chart__legend-item">
          <span className="bar-chart__legend-dot bar-chart__legend-dot--silver" />{t('silver')}
        </span>
        <span className="bar-chart__legend-item">
          <span className="bar-chart__legend-dot bar-chart__legend-dot--bronze" />{t('bronze')}
        </span>
      </div>
    </div>
  );
}
