// EU member states mapped by IOC country code
export const EU_COUNTRY_CODES = new Set([
  'AUT', // Austria
  'BEL', // Belgium
  'BUL', // Bulgaria (IOC code is BUL, not BGR)
  'CRO', // Croatia
  'CYP', // Cyprus
  'CZE', // Czech Republic
  'DEN', // Denmark
  'EST', // Estonia
  'FIN', // Finland
  'FRA', // France
  'GER', // Germany
  'GRE', // Greece
  'HUN', // Hungary
  'IRL', // Ireland
  'ITA', // Italy
  'LAT', // Latvia
  'LTU', // Lithuania
  'LUX', // Luxembourg
  'MLT', // Malta
  'NED', // Netherlands
  'POL', // Poland
  'POR', // Portugal
  'ROU', // Romania
  'SVK', // Slovakia
  'SLO', // Slovenia
  'ESP', // Spain
  'SWE', // Sweden
]);

// Full country names (German)
export const COUNTRY_NAMES = {
  AUT: 'Österreich',
  BUL: 'Bulgarien',
  CAN: 'Kanada',
  CHN: 'China',
  CZE: 'Tschechien',
  FRA: 'Frankreich',
  GER: 'Deutschland',
  ITA: 'Italien',
  JPN: 'Japan',
  KOR: 'Südkorea',
  NOR: 'Norwegen',
  SLO: 'Slowenien',
  SUI: 'Schweiz',
  SWE: 'Schweden',
  USA: 'USA',
  BEL: 'Belgien',
  CRO: 'Kroatien',
  CYP: 'Zypern',
  DEN: 'Dänemark',
  EST: 'Estland',
  FIN: 'Finnland',
  GRE: 'Griechenland',
  HUN: 'Ungarn',
  IRL: 'Irland',
  LAT: 'Lettland',
  LTU: 'Litauen',
  LUX: 'Luxemburg',
  MLT: 'Malta',
  NED: 'Niederlande',
  POL: 'Polen',
  POR: 'Portugal',
  ROU: 'Rumänien',
  SVK: 'Slowakei',
  ESP: 'Spanien',
  GBR: 'Großbritannien',
  AUS: 'Australien',
  NZL: 'Neuseeland',
  BRA: 'Brasilien',
  ARG: 'Argentinien',
  MEX: 'Mexiko',
  RSA: 'Südafrika',
  IND: 'Indien',
  THA: 'Thailand',
  KAZ: 'Kasachstan',
  UZB: 'Usbekistan',
  UKR: 'Ukraine',
  RUS: 'Russland',
  BLR: 'Belarus',
  GEO: 'Georgien',
  ARM: 'Armenien',
  AZE: 'Aserbaidschan',
  TUR: 'Türkei',
  ISR: 'Israel',
  EGY: 'Ägypten',
  NGR: 'Nigeria',
  COL: 'Kolumbien',
  PER: 'Peru',
  CHI: 'Chile',
  CRC: 'Costa Rica',
  CUB: 'Kuba',
  DOM: 'Dominik. Republik',
};

// IOC code to ISO 3166-1 alpha-2 (for flag images)
export const IOC_TO_ISO = {
  AUT: 'AT', BUL: 'BG', CAN: 'CA', CHN: 'CN', CZE: 'CZ',
  FRA: 'FR', GER: 'DE', ITA: 'IT', JPN: 'JP', KOR: 'KR',
  NOR: 'NO', SLO: 'SI', SUI: 'CH', SWE: 'SE', USA: 'US',
  BEL: 'BE', CRO: 'HR', CYP: 'CY', DEN: 'DK', EST: 'EE',
  FIN: 'FI', GRE: 'GR', HUN: 'HU', IRL: 'IE', LAT: 'LV',
  LTU: 'LT', LUX: 'LU', MLT: 'MT', NED: 'NL', POL: 'PL',
  POR: 'PT', ROU: 'RO', SVK: 'SK', ESP: 'ES',
  GBR: 'GB', AUS: 'AU', NZL: 'NZ', BRA: 'BR', ARG: 'AR',
  MEX: 'MX', RSA: 'ZA', IND: 'IN', THA: 'TH', KAZ: 'KZ',
  UZB: 'UZ', UKR: 'UA', RUS: 'RU', BLR: 'BY', GEO: 'GE',
  ARM: 'AM', AZE: 'AZ', TUR: 'TR', ISR: 'IL', EGY: 'EG',
  NGR: 'NG', COL: 'CO', PER: 'PE', CHI: 'CL', CRC: 'CR',
  CUB: 'CU', DOM: 'DO',
};

/**
 * Get flag image URL from IOC code using flagcdn.com
 */
export function getFlagUrl(iocCode) {
  const iso = IOC_TO_ISO[iocCode];
  if (!iso) return null;
  return `https://flagcdn.com/w80/${iso.toLowerCase()}.png`;
}

/**
 * Parse Wikipedia wikitext medal table data into structured format
 */
export function parseWikipediaMedals(wikitext) {
  const entries = [];
  // Match patterns like: gold_NOR = 3 | silver_NOR = 1 | bronze_NOR = 2
  const goldPattern = /gold_([A-Z]{3})\s*=\s*(\d+)/g;
  const silverPattern = /silver_([A-Z]{3})\s*=\s*(\d+)/g;
  const bronzePattern = /bronze_([A-Z]{3})\s*=\s*(\d+)/g;

  // Codes to ignore (not real countries)
  const IGNORED_CODES = new Set(['AIN']); // AIN = Individual Neutral Athletes

  const medals = {};

  let match;
  while ((match = goldPattern.exec(wikitext)) !== null) {
    const [, code, count] = match;
    if (IGNORED_CODES.has(code)) continue;
    if (!medals[code]) medals[code] = { code, gold: 0, silver: 0, bronze: 0 };
    medals[code].gold = parseInt(count, 10);
  }
  while ((match = silverPattern.exec(wikitext)) !== null) {
    const [, code, count] = match;
    if (IGNORED_CODES.has(code)) continue;
    if (!medals[code]) medals[code] = { code, gold: 0, silver: 0, bronze: 0 };
    medals[code].silver = parseInt(count, 10);
  }
  while ((match = bronzePattern.exec(wikitext)) !== null) {
    const [, code, count] = match;
    if (IGNORED_CODES.has(code)) continue;
    if (!medals[code]) medals[code] = { code, gold: 0, silver: 0, bronze: 0 };
    medals[code].bronze = parseInt(count, 10);
  }

  for (const code of Object.keys(medals)) {
    const m = medals[code];
    m.total = m.gold + m.silver + m.bronze;
    m.name = COUNTRY_NAMES[code] || code;
    m.isEU = EU_COUNTRY_CODES.has(code);
    entries.push(m);
  }

  return entries;
}

/**
 * Group medal entries: EU countries combined, non-EU separate
 */
export function groupWithEU(entries) {
  const euCountries = entries.filter(e => e.isEU);
  const nonEU = entries.filter(e => !e.isEU);

  const euCombined = {
    code: 'EU',
    name: 'Europäische Union',
    isEU: true,
    isEUGroup: true,
    gold: euCountries.reduce((s, e) => s + e.gold, 0),
    silver: euCountries.reduce((s, e) => s + e.silver, 0),
    bronze: euCountries.reduce((s, e) => s + e.bronze, 0),
    total: euCountries.reduce((s, e) => s + e.total, 0),
    children: euCountries.sort((a, b) => {
      if (b.gold !== a.gold) return b.gold - a.gold;
      if (b.silver !== a.silver) return b.silver - a.silver;
      if (b.bronze !== a.bronze) return b.bronze - a.bronze;
      return a.name.localeCompare(b.name);
    }),
  };

  const combined = [...nonEU];
  if (euCountries.length > 0) {
    combined.push(euCombined);
  }

  return combined;
}

/**
 * Sort entries by given criteria
 */
export function sortEntries(entries, sortBy = 'gold') {
  return [...entries].sort((a, b) => {
    switch (sortBy) {
      case 'gold':
        if (b.gold !== a.gold) return b.gold - a.gold;
        if (b.silver !== a.silver) return b.silver - a.silver;
        if (b.bronze !== a.bronze) return b.bronze - a.bronze;
        return a.name.localeCompare(b.name);
      case 'total':
        if (b.total !== a.total) return b.total - a.total;
        if (b.gold !== a.gold) return b.gold - a.gold;
        return a.name.localeCompare(b.name);
      case 'silver':
        if (b.silver !== a.silver) return b.silver - a.silver;
        if (b.gold !== a.gold) return b.gold - a.gold;
        return a.name.localeCompare(b.name);
      case 'bronze':
        if (b.bronze !== a.bronze) return b.bronze - a.bronze;
        if (b.gold !== a.gold) return b.gold - a.gold;
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });
}

/**
 * Fetch medal data from Wikipedia API
 */
export async function fetchMedalData() {
  const url = 'https://en.wikipedia.org/w/api.php?' + new URLSearchParams({
    action: 'parse',
    page: '2026_Winter_Olympics_medal_table',
    format: 'json',
    prop: 'wikitext',
    origin: '*', // CORS
  });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Wikipedia API error: ${response.status}`);
  }

  const data = await response.json();
  const wikitext = data?.parse?.wikitext?.['*'];
  
  if (!wikitext) {
    throw new Error('Could not parse Wikipedia response');
  }

  return parseWikipediaMedals(wikitext);
}
