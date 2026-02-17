import { writeFile } from 'node:fs/promises';

const CARDS_URL = 'https://dune-imperium.ru/cards/';

const cleanText = (value) =>
  value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const collectFilterMap = (html, key) => {
  const map = new Map();
  const pattern = new RegExp(
    `<a[^>]*data-filter="${key}=([^"]+)"[^>]*>([\\s\\S]*?)<\\/a>`,
    'g',
  );
  let match;
  while ((match = pattern.exec(html)) !== null) {
    const token = cleanText(match[1]).replace(/\s+/g, '');
    const label = cleanText(match[2]);
    if (token && label) {
      map.set(token, label);
    }
  }
  return map;
};

const normalizeSetLabel = (label) => {
  if (label === 'Расцвет иксианцев') {
    return 'Расцвет Иксианцев';
  }
  return label;
};

const normalizeCellLabel = (label) => {
  if (label === 'Населенный пункт') {
    return 'Населённый пункт';
  }
  return label;
};

const parseCardAnchors = (html) => {
  const anchors = [];
  const cardPattern =
    /<a\s+class="card-item-wrapper"[\s\S]*?data-fancybox="cards"[\s\S]*?<\/a>/g;
  let match;
  while ((match = cardPattern.exec(html)) !== null) {
    anchors.push(match[0]);
  }
  return anchors;
};

const attr = (segment, key) =>
  (segment.match(new RegExp(`${key}="([^"]*)"`, 'i')) || [])[1] ?? '';

const normalizeSet = (rawSet, setMap) => {
  const compact = cleanText(rawSet).replace(/\s+/g, '');
  if (setMap.has(compact)) {
    return setMap.get(compact);
  }

  // Known broken source value on the page where HTML leaks into data-set.
  if (rawSet.includes('Командная')) {
    return 'Восстание';
  }

  return 'Дюна Империя';
};

const tokenList = (value) =>
  value
    .split(' ')
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item) => item !== 'null');

const mapTokens = (tokens, map) => {
  const values = [];
  for (const token of tokens) {
    const mapped = map.get(token);
    if (mapped && !values.includes(mapped)) {
      values.push(mapped);
    }
  }
  return values;
};

const toPropertyList = (segment, propertyMap) => {
  const properties = [];
  for (const [token, label] of propertyMap.entries()) {
    const value = attr(segment, `data-${token}`);
    if (value === '1') {
      properties.push(label);
    }
  }
  return properties;
};

const collectPropertyMap = (html) => {
  const map = new Map();
  const labelByToken = {
    bonus: 'Бонус при покупке',
    unload: 'Балласт',
    graft: 'Сращивание',
    tleilax: 'Тлейлаксу',
    command: 'Приказ',
    team: 'Командная',
    choam: 'КООАМ',
  };

  for (const token of Object.keys(labelByToken)) {
    const pattern = new RegExp(
      `<a[^>]*data-filter="${token}=1"[^>]*>[\\s\\S]*?<\\/a>`,
      'i',
    );
    if (pattern.test(html)) {
      map.set(token, labelByToken[token]);
    }
  }

  return map;
};

const main = async () => {
  const response = await fetch(CARDS_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${CARDS_URL}: HTTP ${response.status}`);
  }

  const html = await response.text();

  const setMap = collectFilterMap(html, 'set');
  const factionMap = collectFilterMap(html, 'tag');
  const cellMap = collectFilterMap(html, 'cell');
  const propertyMap = collectPropertyMap(html);

  const cards = parseCardAnchors(html).map((segment, index) => {
    const name = cleanText(attr(segment, 'data-name'));
    const setRaw = attr(segment, 'data-set');
    const factionTokens = tokenList(attr(segment, 'data-tag'));
    const cellTokens = tokenList(attr(segment, 'data-cell'));

    return {
      id: index + 1,
      name,
      nameEn: name,
      cost: Number.parseInt(attr(segment, 'data-cost') || '0', 10) || 0,
      set: normalizeSetLabel(normalizeSet(setRaw, setMap)),
      factions: mapTokens(factionTokens, factionMap),
      cells: mapTokens(cellTokens, cellMap).map(normalizeCellLabel),
      properties: toPropertyList(segment, propertyMap),
      imageUrl: attr(segment, 'href'),
      isOfficial: attr(segment, 'data-fan') !== '1',
    };
  });

  await writeFile('src/data/cards.json', `${JSON.stringify(cards, null, 2)}\n`, 'utf8');
  console.log(`Updated src/data/cards.json with ${cards.length} cards.`);
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
