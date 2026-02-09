import React, { useState } from 'react';
import { useTranslation } from './LanguageContext';
import { getFlagUrl } from './medalData';

function MedalCell({ value, type }) {
  const isZero = value === 0;
  return (
    <td className={`medal-cell medal-cell--${type} ${isZero ? 'medal-cell--zero' : ''}`}>
      {value}
    </td>
  );
}

function EUHearts() {
  const hearts = Array.from({ length: 6 }, (_, i) => {
    const left = 10 + Math.random() * 80;
    const delay = i * 2.5 + Math.random() * 2;
    const duration = 4 + Math.random() * 3;
    const size = 8 + Math.random() * 5;
    return (
      <span
        key={i}
        className="eu-heart"
        style={{
          left: `${left}%`,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
          fontSize: `${size}px`,
        }}
      >
        💛
      </span>
    );
  });
  return <div className="eu-hearts">{hearts}</div>;
}

function CountryInfo({ entry }) {
  const { t, countryName } = useTranslation();
  if (entry.isEUGroup) {
    return (
      <div className="country" style={{ position: 'relative' }}>
        <EUHearts />
        <span className="country__flag--eu" role="img" aria-label="EU">🇪🇺</span>
        <div>
          <div className="country__name country__name--eu">{t('euName')}</div>
          <div className="country__code">{entry.children.length} {t('euMembers')}</div>
        </div>
      </div>
    );
  }

  const flagUrl = getFlagUrl(entry.code);
  return (
    <div className="country">
      {flagUrl ? (
        <img
          className="country__flag"
          src={flagUrl}
          alt={countryName(entry.code)}
          loading="lazy"
        />
      ) : (
        <span className="country__flag" style={{ background: '#334', display: 'inline-block' }} />
      )}
      <div>
        <div className="country__name">{countryName(entry.code)}</div>
        <div className="country__code">{entry.code}</div>
      </div>
    </div>
  );
}

function MedalRow({ entry, rank, onToggleEU }) {
  const { t } = useTranslation();
  const isEUGroup = entry.isEUGroup;
  const topClass = rank === 1 ? 'medal-row--top-1' : rank === 2 ? 'medal-row--top-2' : rank === 3 ? 'medal-row--top-3' : '';
  const euClass = isEUGroup ? 'medal-row--eu' : '';

  return (
    <tr
      className={`medal-row ${topClass} ${euClass}`}
      onClick={isEUGroup ? onToggleEU : undefined}
      title={isEUGroup ? t('clickToExpand') : undefined}
    >
      <td>
        <span className={`rank ${rank <= 3 ? `rank--${rank}` : ''}`}>{rank}</span>
      </td>
      <td>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <CountryInfo entry={entry} />
        </div>
      </td>
      <MedalCell value={entry.gold} type="gold" />
      <MedalCell value={entry.silver} type="silver" />
      <MedalCell value={entry.bronze} type="bronze" />
      <MedalCell value={entry.total} type="total" />
    </tr>
  );
}

function EUChildRow({ entry }) {
  const { countryName } = useTranslation();
  const flagUrl = getFlagUrl(entry.code);
  return (
    <tr className="medal-row medal-row--eu-child eu-children-enter">
      <td></td>
      <td>
        <div className="country">
          {flagUrl ? (
            <img
              className="country__flag"
              src={flagUrl}
              alt={countryName(entry.code)}
              loading="lazy"
            />
          ) : (
            <span className="country__flag" style={{ background: '#334', display: 'inline-block' }} />
          )}
          <div>
            <div className="country__name" style={{ fontSize: '0.88rem' }}>{countryName(entry.code)}</div>
            <div className="country__code">{entry.code}</div>
          </div>
        </div>
      </td>
      <MedalCell value={entry.gold} type="gold" />
      <MedalCell value={entry.silver} type="silver" />
      <MedalCell value={entry.bronze} type="bronze" />
      <MedalCell value={entry.total} type="total" />
    </tr>
  );
}

export default function MedalTable({ entries, sortBy }) {
  const { t } = useTranslation();
  const [euOpen, setEUOpen] = useState(false);

  let rank = 0;
  let lastGold = -1, lastSilver = -1, lastBronze = -1;

  return (
    <>
      <table className="medal-table">
        <thead className="medal-table__header">
          <tr>
            <th>{t('rank')}</th>
            <th>{t('country')}</th>
            <th><span className="medal-dot medal-dot--gold" />{t('gold')}</th>
            <th><span className="medal-dot medal-dot--silver" />{t('silver')}</th>
            <th><span className="medal-dot medal-dot--bronze" />{t('bronze')}</th>
            <th>{t('total')}</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, i) => {
            // Calculate rank (shared ranks for ties)
            if (sortBy === 'gold') {
              if (entry.gold !== lastGold || entry.silver !== lastSilver || entry.bronze !== lastBronze) {
                rank = i + 1;
                lastGold = entry.gold;
                lastSilver = entry.silver;
                lastBronze = entry.bronze;
              }
            } else {
              rank = i + 1;
            }

            return (
              <React.Fragment key={entry.code}>
                <MedalRow
                  entry={entry}
                  rank={rank}
                  onToggleEU={() => setEUOpen(!euOpen)}
                />
                {entry.isEUGroup && euOpen && entry.children.map(child => (
                  <EUChildRow key={child.code} entry={child} />
                ))}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
