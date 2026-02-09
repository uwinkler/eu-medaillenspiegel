import { useTranslation } from './LanguageContext';

function MiniPie({ euValue, othersValue }) {
  const total = euValue + othersValue;
  if (total === 0) return <div className="mini-pie" />;
  const euPct = (euValue / total) * 100;
  const gradient = `conic-gradient(
    var(--eu-blue) 0% ${euPct}%,
    #d0d5dc ${euPct}% 100%
  )`;

  return (
    <div className="mini-pie" style={{ background: gradient }} title={`🇪🇺 EU: ${euValue} · Others: ${othersValue}`}>
      <div className="mini-pie__hole" />
    </div>
  );
}

export default function MedalStats({ rawData }) {
  const { t } = useTranslation();

  if (!rawData || rawData.length === 0) return null;

  const euEntries = rawData.filter(e => e.isEU);
  const othersEntries = rawData.filter(e => !e.isEU);

  const eu = {
    gold: euEntries.reduce((s, e) => s + e.gold, 0),
    silver: euEntries.reduce((s, e) => s + e.silver, 0),
    bronze: euEntries.reduce((s, e) => s + e.bronze, 0),
    total: euEntries.reduce((s, e) => s + e.total, 0),
  };
  const all = {
    gold: rawData.reduce((s, e) => s + e.gold, 0),
    silver: rawData.reduce((s, e) => s + e.silver, 0),
    bronze: rawData.reduce((s, e) => s + e.bronze, 0),
    total: rawData.reduce((s, e) => s + e.total, 0),
  };
  const others = {
    gold: all.gold - eu.gold,
    silver: all.silver - eu.silver,
    bronze: all.bronze - eu.bronze,
    total: all.total - eu.total,
  };

  const cards = [
    { key: 'gold', eu: eu.gold, total: all.gold, others: others.gold },
    { key: 'silver', eu: eu.silver, total: all.silver, others: others.silver },
    { key: 'bronze', eu: eu.bronze, total: all.bronze, others: others.bronze },
    { key: 'total', eu: eu.total, total: all.total, others: others.total },
  ];

  return (
    <div className="medal-stats">
      {cards.map(c => (
        <div key={c.key} className={`medal-stats__card medal-stats__card--${c.key}`}>
          <div className="medal-stats__top">
            <div className="medal-stats__numbers">
              <div className="medal-stats__value">
                <span className="medal-stats__eu-value">{c.eu}</span>
                <span className="medal-stats__separator">/</span>
                <span className="medal-stats__total-value">{c.total}</span>
              </div>
              <div className="medal-stats__label">{t(c.key)}</div>
            </div>
            <MiniPie euValue={c.eu} othersValue={c.others} />
          </div>
          <div className="medal-stats__breakdown">
            <span className="medal-stats__eu">🇪🇺 EU</span>
            <span className="medal-stats__others">🌍 {t('allCountries')}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
