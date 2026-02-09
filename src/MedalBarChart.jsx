import { useState } from 'react';
import { getFlagUrl } from './medalData';

function BarRow({ entry, maxTotal, isChild }) {
  const goldWidth = (entry.gold / maxTotal) * 100;
  const silverWidth = (entry.silver / maxTotal) * 100;
  const bronzeWidth = (entry.bronze / maxTotal) * 100;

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
              alt={entry.name}
              loading="lazy"
            />
          ) : (
            <span className="bar-chart__flag" />
          )
        )}
        <span className="bar-chart__name">{entry.name}</span>
      </div>
      <div className="bar-chart__bars">
        <div className="bar-chart__track">
          {entry.gold > 0 && (
            <div
              className="bar-chart__segment bar-chart__segment--gold"
              style={{ width: `${goldWidth}%` }}
              title={`${entry.gold} Gold`}
            >
              {entry.gold >= 1 && <span className="bar-chart__seg-label">{entry.gold}</span>}
            </div>
          )}
          {entry.silver > 0 && (
            <div
              className="bar-chart__segment bar-chart__segment--silver"
              style={{ width: `${silverWidth}%` }}
              title={`${entry.silver} Silber`}
            >
              {entry.silver >= 1 && <span className="bar-chart__seg-label">{entry.silver}</span>}
            </div>
          )}
          {entry.bronze > 0 && (
            <div
              className="bar-chart__segment bar-chart__segment--bronze"
              style={{ width: `${bronzeWidth}%` }}
              title={`${entry.bronze} Bronze`}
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
  const [euOpen, setEUOpen] = useState(false);
  // Sort by total medals descending
  const sorted = [...entries].sort((a, b) => b.total - a.total);
  // Find the max total for scaling
  const maxTotal = Math.max(...sorted.map(e => e.total), 1);

  return (
    <div className="bar-chart">
      <h2 className="bar-chart__title">Medaillen nach Nationen</h2>
      <div className="bar-chart__container">
        {sorted.map(entry => (
          <div key={entry.code}>
            <div
              onClick={entry.isEUGroup ? () => setEUOpen(!euOpen) : undefined}
              style={entry.isEUGroup ? { cursor: 'pointer' } : undefined}
              title={entry.isEUGroup ? 'Klicken zum Aufklappen' : undefined}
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
          <span className="bar-chart__legend-dot bar-chart__legend-dot--gold" />Gold
        </span>
        <span className="bar-chart__legend-item">
          <span className="bar-chart__legend-dot bar-chart__legend-dot--silver" />Silber
        </span>
        <span className="bar-chart__legend-item">
          <span className="bar-chart__legend-dot bar-chart__legend-dot--bronze" />Bronze
        </span>
      </div>
    </div>
  );
}
