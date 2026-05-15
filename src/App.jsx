import { useState, useEffect, useRef, useMemo, Component } from 'react';
import Globe from 'react-globe.gl';

// ─── BRAND ────────────────────────────────────────────────────────────────────
const HT_ORANGE = '#E8500A';
const HT_DARK = '#FFFFFF';
const HT_CARD = '#F3F4F6';
const HT_BORDER = '#E5E7EB';
const HT_MUTED = '#6B7280';
const HT_TEXT = '#111827';
const HT_SOFT = '#FFFFFF';
const LOGO_B64 =
  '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';

// ─── DADOS ────────────────────────────────────────────────────────────────────
const CITY_COORDS = {
  Porto: { lat: 41.1579, lng: -8.6291 },
  Lisboa: { lat: 38.7169, lng: -9.1399 },
  Madrid: { lat: 40.4168, lng: -3.7038 },
  Londres: { lat: 51.5074, lng: -0.1278 },
  Paris: { lat: 48.8566, lng: 2.3522 },
  Berlim: { lat: 52.52, lng: 13.405 },
  'Rio de Janeiro': { lat: -22.9068, lng: -43.1729 },
  Riyadh: { lat: 24.7136, lng: 46.6753 },
  Miami: { lat: 25.7617, lng: -80.1918 },
  Barcelona: { lat: 41.3851, lng: 2.1734 },
  Amesterdão: { lat: 52.3676, lng: 4.9041 },
  Milão: { lat: 45.4654, lng: 9.1859 },
  Munique: { lat: 48.1351, lng: 11.582 },
  Dubai: { lat: 25.2048, lng: 55.2708 },
  'Nova Iorque': { lat: 40.7128, lng: -74.006 },
  Bucareste: { lat: 44.4268, lng: 26.1025 },
};

// Reconhecimento flexível de cidades: usa lista local, cache e OpenStreetMap/Nominatim.
const normalizeText = (txt = '') =>
  txt
    .toString()
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, ' ');

const CITY_ALIASES = {
  porto: 'Porto',
  lisboa: 'Lisboa',
  lisbon: 'Lisboa',
  madrid: 'Madrid',
  londres: 'Londres',
  london: 'Londres',
  paris: 'Paris',
  berlim: 'Berlim',
  berlin: 'Berlim',
  'rio de janeiro': 'Rio de Janeiro',
  riyadh: 'Riyadh',
  riad: 'Riyadh',
  miami: 'Miami',
  barcelona: 'Barcelona',
  amesterdao: 'Amesterdão',
  amsterdam: 'Amesterdão',
  milao: 'Milão',
  milan: 'Milão',
  munique: 'Munique',
  munich: 'Munique',
  dubai: 'Dubai',
  'nova iorque': 'Nova Iorque',
  'new york': 'Nova Iorque',
  bucareste: 'Bucareste',
  bucharest: 'Bucareste',
};

function getCachedCityCoords(cidade, pais = '') {
  const clean = normalizeText(cidade);
  const alias = CITY_ALIASES[clean];
  if (alias && CITY_COORDS[alias])
    return { cidade: alias, ...CITY_COORDS[alias] };
  const exact = Object.keys(CITY_COORDS).find(
    (c) => normalizeText(c) === clean
  );
  if (exact) return { cidade: exact, ...CITY_COORDS[exact] };
  return null;
}

async function resolveCityCoords(cidade, pais = '') {
  const cached = getCachedCityCoords(cidade, pais);
  if (cached) return cached;

  const query = encodeURIComponent([cidade, pais].filter(Boolean).join(', '));
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${query}`
    );
    const data = await res.json();
    if (data?.[0]) {
      const coords = {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
      return { cidade, ...coords };
    }
  } catch {}
  return null;
}

function getPlayerCoords(p) {
  if (typeof p.lat === 'number' && typeof p.lng === 'number')
    return { lat: p.lat, lng: p.lng };
  return getCachedCityCoords(p.cidade, p.pais);
}

const DEMO_PLAYERS = [
  {
    id: 1,
    nome: 'Carlos Mendes',
    clube: 'SL Benfica Basketball',
    cidade: 'Lisboa',
    pais: 'Portugal',
    valor: 85000,
    foto: null,
  },
  {
    id: 2,
    nome: 'João Silva',
    clube: 'Real Madrid Baloncesto',
    cidade: 'Madrid',
    pais: 'Espanha',
    valor: 320000,
    foto: null,
  },
  {
    id: 3,
    nome: 'Tomás Ferreira',
    clube: 'FC Porto Basket',
    cidade: 'Porto',
    pais: 'Portugal',
    valor: 65000,
    foto: null,
  },
  {
    id: 4,
    nome: 'André Gomes Jr.',
    clube: 'London Lions',
    cidade: 'Londres',
    pais: 'Inglaterra',
    valor: 210000,
    foto: null,
  },
  {
    id: 5,
    nome: 'Rui Pinto',
    clube: 'Paris Basketball',
    cidade: 'Paris',
    pais: 'França',
    valor: 175000,
    foto: null,
  },
  {
    id: 6,
    nome: 'Miguel Costa',
    clube: 'ALBA Berlin',
    cidade: 'Berlim',
    pais: 'Alemanha',
    valor: 98000,
    foto: null,
  },
  {
    id: 7,
    nome: 'Diogo Nunes',
    clube: 'Flamengo Basquete',
    cidade: 'Rio de Janeiro',
    pais: 'Brasil',
    valor: 42000,
    foto: null,
  },
  {
    id: 8,
    nome: 'Fábio Alves',
    clube: 'Al-Hilal Basketball',
    cidade: 'Riyadh',
    pais: 'Arábia Saudita',
    valor: 410000,
    foto: null,
  },
  {
    id: 9,
    nome: 'Luís Baptista',
    clube: 'Miami Heat',
    cidade: 'Miami',
    pais: 'EUA',
    valor: 850000,
    foto: null,
  },
  {
    id: 10,
    nome: 'Pedro Rodrigues',
    clube: 'FC Barcelona Bàsquet',
    cidade: 'Barcelona',
    pais: 'Espanha',
    valor: 295000,
    foto: null,
  },
  {
    id: 11,
    nome: 'Nuno Santos',
    clube: 'New York Knicks',
    cidade: 'Nova Iorque',
    pais: 'EUA',
    valor: 1200000,
    foto: null,
  },
  {
    id: 12,
    nome: 'Bruno Tavares',
    clube: 'Olimpia Milano',
    cidade: 'Milão',
    pais: 'Itália',
    valor: 155000,
    foto: null,
  },
];

const DEMO_ROSTER = [
  { id: 'ath-1', nome: 'Norman Domingos', posicao: 'Center', foto: null },
  { id: 'ath-2', nome: 'Hakeem Wilson', posicao: 'Point Guard', foto: null },
  { id: 'ath-3', nome: 'Exauce Kitambo', posicao: 'Power Forward', foto: null },
  { id: 'ath-4', nome: 'Charles Tripp', posicao: 'Small Forward', foto: null },
  {
    id: 'ath-5',
    nome: 'Christian Simmons',
    posicao: 'Power Forward',
    foto: null,
  },
  { id: 'ath-6', nome: 'Jordan Doss', posicao: 'Small Forward', foto: null },
  { id: 'ath-7', nome: 'Vinicius Ruiz', posicao: 'Center', foto: null },
  { id: 'ath-8', nome: 'Alex Cunningham', posicao: 'Point Guard', foto: null },
  { id: 'ath-9', nome: 'Rui Arlindo Martins', posicao: 'Center', foto: null },
  { id: 'ath-10', nome: 'Dijarn Watters', posicao: 'Center', foto: null },
  { id: 'ath-11', nome: 'Mbaye Ndong', posicao: 'Center', foto: null },
  { id: 'ath-12', nome: 'Aquil Stewart', posicao: 'Point Guard', foto: null },
  { id: 'ath-13', nome: 'DeSean Green', posicao: 'Point Guard', foto: null },
  { id: 'ath-14', nome: 'Andrii Butko', posicao: 'Shooting Guard', foto: null },
  { id: 'ath-15', nome: 'A.J. Pacher', posicao: 'Center', foto: null },
  { id: 'ath-16', nome: 'Shawn Summers', posicao: 'Point Guard', foto: null },
  { id: 'ath-17', nome: 'Antoine Dauphoud', posicao: 'Center', foto: null },
  { id: 'ath-18', nome: 'António Dinis', posicao: 'Center', foto: null },
  { id: 'ath-19', nome: 'Malik Hunt', posicao: 'Power Forward', foto: null },
  { id: 'ath-20', nome: 'Alberto Jorge', posicao: 'Center', foto: null },
  { id: 'ath-21', nome: 'Dylan Spriggins', posicao: 'Point Guard', foto: null },
  { id: 'ath-22', nome: 'Javion May', posicao: 'Point Guard', foto: null },
  { id: 'ath-23', nome: 'Basir Momeni', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-24',
    nome: 'Stefan Stevanovic',
    posicao: 'Point Guard',
    foto: null,
  },
  { id: 'ath-25', nome: 'Victor Revenga', posicao: 'Point Guard', foto: null },
  { id: 'ath-26', nome: 'Tyjhai Byers', posicao: 'Center', foto: null },
  { id: 'ath-27', nome: 'Amore Smith', posicao: 'Center', foto: null },
  { id: 'ath-28', nome: 'Jackson Reid', posicao: 'Point Guard', foto: null },
  { id: 'ath-29', nome: 'Jamie Miller', posicao: 'Point Guard', foto: null },
  { id: 'ath-30', nome: 'Keith Warren', posicao: 'Point Guard', foto: null },
  { id: 'ath-31', nome: 'Nebojša Smiljanić', posicao: 'Center', foto: null },
  { id: 'ath-32', nome: 'Lamar Lovelace', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-33',
    nome: 'Vladimir Manastyrly',
    posicao: 'Small Forward',
    foto: null,
  },
  {
    id: 'ath-34',
    nome: 'Ofure Ujadughele',
    posicao: 'Point Guard',
    foto: null,
  },
  {
    id: 'ath-35',
    nome: 'Miljan Popadic',
    posicao: 'Small Forward',
    foto: null,
  },
  { id: 'ath-36', nome: 'Xavier Newson', posicao: 'Point Guard', foto: null },
  { id: 'ath-37', nome: 'João Pedro', posicao: 'Power Forward', foto: null },
  {
    id: 'ath-38',
    nome: 'Dominykas Šimonis',
    posicao: 'Shooting Guard',
    foto: null,
  },
  { id: 'ath-39', nome: 'Richard Wilson', posicao: '', foto: null },
  {
    id: 'ath-40',
    nome: 'Brandon Adelman',
    posicao: 'Point Guard',
    foto: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...',
  },
  { id: 'ath-41', nome: 'Paul Johnson', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-42',
    nome: 'Aleksej Ilicic',
    posicao: 'Shooting Guard',
    foto: null,
  },
  { id: 'ath-43', nome: 'Valdelicio Joaquim', posicao: 'Center', foto: null },
  { id: 'ath-44', nome: 'Mubashar Ali', posicao: 'Center', foto: null },
  { id: 'ath-45', nome: 'Chol Marial', posicao: 'Center', foto: null },
  {
    id: 'ath-46',
    nome: 'Emmanuel Izunabor Chizoba',
    posicao: 'Center',
    foto: null,
  },
  { id: 'ath-47', nome: 'Michael Eric', posicao: 'Center', foto: null },
  {
    id: 'ath-48',
    nome: 'Abel Baptista',
    posicao: 'Shooting Guard',
    foto: null,
  },
  { id: 'ath-49', nome: 'Noé Botuli', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-50',
    nome: 'Patrick Lanipekun',
    posicao: 'Shooting Guard',
    foto: null,
  },
  { id: 'ath-51', nome: 'Pedro Silva', posicao: 'Shooting Guard', foto: null },
  { id: 'ath-52', nome: 'Zane de Souza', posicao: 'Point Guard', foto: null },
  { id: 'ath-53', nome: 'Eric Pedro', posicao: 'Center', foto: null },
  { id: 'ath-54', nome: 'Pierre Kouakou', posicao: 'Center', foto: null },
  { id: 'ath-55', nome: 'Treshawn Gause', posicao: 'Point Guard', foto: null },
  { id: 'ath-56', nome: 'Anthony Moe', posicao: 'Center', foto: null },
  { id: 'ath-57', nome: 'Isaiah Willis', posicao: 'Point Guard', foto: null },
  { id: 'ath-58', nome: 'Bamba Cissé', posicao: 'Small Forward', foto: null },
  {
    id: 'ath-59',
    nome: 'Custódio da Cruz Fernando Germano',
    posicao: 'Point Guard',
    foto: null,
  },
  {
    id: 'ath-60',
    nome: 'Daniel Lucas Da Costa Lubambuka',
    posicao: 'Small Forward',
    foto: null,
  },
  { id: 'ath-61', nome: 'Jervae Robinson', posicao: 'Point Guard', foto: null },
  { id: 'ath-62', nome: 'Jaheim Lewis', posicao: 'Point Guard', foto: null },
  { id: 'ath-63', nome: 'Zekiah Owens', posicao: 'Power Forward', foto: null },
  { id: 'ath-64', nome: 'Amoni Clarke', posicao: 'Point Guard', foto: null },
  { id: 'ath-65', nome: 'Helder Semedo', posicao: 'Small Forward', foto: null },
  { id: 'ath-66', nome: 'NaZea Fowlks', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-67',
    nome: 'Lamarqus Merchant Jr.',
    posicao: 'Point Guard',
    foto: null,
  },
  { id: 'ath-68', nome: 'Omarion Jett', posicao: 'Point Guard', foto: null },
  { id: 'ath-69', nome: 'Da’kquan Davis', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-70',
    nome: 'Keysean Faulkner-Smith',
    posicao: 'Center',
    foto: null,
  },
  { id: 'ath-71', nome: 'Keivonte Watts', posicao: 'Point Guard', foto: null },
  { id: 'ath-72', nome: 'Troy Norris', posicao: 'Point Guard', foto: null },
  { id: 'ath-73', nome: 'Pat McLachlan', posicao: 'Point Guard', foto: null },
  { id: 'ath-74', nome: 'André Afonso', posicao: 'Power Forward', foto: null },
  { id: 'ath-75', nome: 'Afonso Ruas', posicao: 'Shooting Guard', foto: null },
  { id: 'ath-76', nome: 'Ahmad Young', posicao: 'Shooting Guard', foto: null },
  {
    id: 'ath-77',
    nome: 'Nicolas Dierynck',
    posicao: 'Shooting Guard',
    foto: null,
  },
  { id: 'ath-78', nome: 'Yusuf Mohamed', posicao: 'Power Forward', foto: null },
  {
    id: 'ath-79',
    nome: 'Afonso Guedes',
    posicao: 'Shooting Guard',
    foto: null,
  },
  {
    id: 'ath-80',
    nome: 'Jared Franklin',
    posicao: 'Power Forward',
    foto: null,
  },
  { id: 'ath-81', nome: 'TJ Doman', posicao: 'Power Forward', foto: null },
  { id: 'ath-82', nome: 'Cooper Dewit', posicao: 'Power Forward', foto: null },
];

const DEMO_ELITE = [
  { id: 'eli-1', nome: 'Alex Cunningham', posicao: 'Point Guard', foto: null },
  { id: 'eli-2', nome: 'Cooper Dewit', posicao: 'Power Forward', foto: null },
  { id: 'eli-3', nome: 'Jackson Reid', posicao: 'Point Guard', foto: null },
  { id: 'eli-4', nome: 'Jared Franklin', posicao: 'Power Forward', foto: null },
  { id: 'eli-5', nome: 'TJ Doman', posicao: 'Power Forward', foto: null },
  { id: 'eli-6', nome: 'Treshawn Gause', posicao: 'Point Guard', foto: null },
  { id: 'eli-7', nome: 'Yusuf Mohamed', posicao: 'Power Forward', foto: null },
  { id: 'eli-8', nome: 'Juwan White', posicao: 'Combo Guard', foto: null },
  { id: 'eli-9', nome: 'Dshun Edwards', posicao: 'Combo Guard', foto: null },
  { id: 'eli-10', nome: 'Cameron Walker', posicao: 'Combo Guard', foto: null },
  { id: 'eli-11', nome: 'Monty Edwards', posicao: 'Combo Guard', foto: null },
];

function mergeRosterWithDefaults(savedRoster = []) {
  const saved = Array.isArray(savedRoster) ? savedRoster : [];
  const savedByName = new Map(saved.map((a) => [normalizeText(a.nome), a]));

  const mergedDefaults = DEMO_ROSTER.map((a) => {
    const existing = savedByName.get(normalizeText(a.nome));
    return existing
      ? {
          ...a,
          ...existing,
          nome: existing.nome || a.nome,
          posicao: existing.posicao || a.posicao,
        }
      : a;
  });

  const extraSaved = saved.filter(
    (a) =>
      !DEMO_ROSTER.some((d) => normalizeText(d.nome) === normalizeText(a.nome))
  );

  return [...mergedDefaults, ...extraSaved];
}

const sortNameKey = (value = '') =>
  value
    .toString()
    .replace(/\u00A0/g, ' ')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const sortByName = (arr = []) =>
  [...arr].sort((a, b) =>
    sortNameKey(a?.nome || '').localeCompare(sortNameKey(b?.nome || ''), 'pt', {
      sensitivity: 'base',
      numeric: true,
    })
  );

// Taxa usada para converter Agent Fees em USD para EUR na Visão Geral.
// Atualiza este valor quando quiseres usar outra taxa cambial.
const USD_TO_EUR_RATE = 0.92;

const fmt = (v, currency = 'EUR') =>
  new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Number(v) || 0);

const getFeeCurrency = (p) => p?.moeda || p?.currency || 'EUR';
const feeToEur = (p) => {
  const value = Number(p?.valor) || 0;
  return getFeeCurrency(p) === 'USD' ? value * USD_TO_EUR_RATE : value;
};
const fmtFee = (p) => fmt(p?.valor || 0, getFeeCurrency(p));
const uid = () => Date.now() + Math.random();
function groupBy(arr, key, val) {
  return arr.reduce((acc, item) => {
    const k = item[key];
    if (!acc[k]) acc[k] = { label: k, total: 0, count: 0 };
    acc[k].total += val === 'valor' ? feeToEur(item) : item[val];
    acc[k].count++;
    return acc;
  }, {});
}

// ─── LOGO REAL ────────────────────────────────────────────────────────────────
function HoopTicketLogo({ size = 36 }) {
  return (
    <img
      src={`data:image/png;base64,${LOGO_B64}`}
      alt="HoopTicket"
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        borderRadius: 6,
      }}
    />
  );
}

// ─── AVATAR COM FOTO ──────────────────────────────────────────────────────────
function PlayerAvatar({ player, size = 42 }) {
  const safeName = player?.nome || '?';
  const initials = safeName
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        flexShrink: 0,
        background: player.foto ? 'transparent' : `${HT_ORANGE}22`,
        border: `2px solid ${player.foto ? HT_ORANGE : HT_BORDER}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {player.foto ? (
        <img
          src={player.foto}
          alt={safeName}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <span
          style={{ color: HT_ORANGE, fontWeight: 900, fontSize: size * 0.33 }}
        >
          {initials}
        </span>
      )}
    </div>
  );
}

// ─── GLOBO 3D COM MAPA ────────────────────────────────────────────────────────
function Globe3D({ players, onCityClick }) {
  const globeRef = useRef(null);
  const [countries, setCountries] = useState([]);
  const [ready, setReady] = useState(false);

  const byCity = useMemo(() => {
    const r = {};
    players.forEach((p) => {
      const c = getPlayerCoords(p);
      if (!c) return;
      const key = `${p.cidade}-${p.pais || ''}`;
      if (!r[key]) {
        r[key] = {
          cidade: p.cidade,
          pais: p.pais,
          lat: c.lat,
          lng: c.lng,
          players: [],
        };
      }
      r[key].players.push(p);
    });

    return Object.values(r).map((c) => ({
      ...c,
      count: c.players.length,
      total: c.players.reduce((sum, p) => sum + feeToEur(p), 0),
    }));
  }, [players]);

  useEffect(() => {
    let active = true;
    fetch(
      'https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson'
    )
      .then((res) => res.json())
      .then((data) => {
        if (active) setCountries(data.features || []);
      })
      .catch(() => {
        if (active) setCountries([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!globeRef.current) return;
    globeRef.current.pointOfView({ lat: 20, lng: -18, altitude: 2.15 }, 900);
    const controls = globeRef.current.controls?.();
    if (controls) {
      controls.enableZoom = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.45;
      controls.enableDamping = true;
    }
    setReady(true);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 390,
          height: 'min(390px, calc(100vw - 32px))',
          minHeight: 360,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 28,
          overflow: 'hidden',
        }}
      >
        <Globe
          ref={globeRef}
          width={390}
          height={390}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png"
          showAtmosphere={true}
          atmosphereColor="#7DD3FC"
          atmosphereAltitude={0.18}
          polygonsData={countries}
          polygonCapColor={() => 'rgba(255,255,255,0.12)'}
          polygonSideColor={() => 'rgba(255,255,255,0.03)'}
          polygonStrokeColor={() => 'rgba(255,255,255,0.42)'}
          polygonAltitude={0.006}
          pointsData={byCity}
          pointLat="lat"
          pointLng="lng"
          pointAltitude={0.055}
          pointRadius={(d) => 0.34 + Math.min(d.count, 8) * 0.055}
          pointColor={() => HT_ORANGE}
          pointResolution={28}
          onPointClick={(d) => onCityClick && onCityClick(d)}
          htmlElementsData={byCity}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.058}
          htmlElement={(d) => {
            const wrap = document.createElement('div');
            wrap.style.position = 'relative';
            wrap.style.width = '64px';
            wrap.style.height = '64px';
            // Área invisível maior e centrada para facilitar o toque no telemóvel.
            wrap.style.transform = 'translate(-50%, -100%)';
            wrap.style.cursor = 'pointer';
            wrap.style.display = 'flex';
            wrap.style.alignItems = 'center';
            wrap.style.justifyContent = 'center';
            wrap.style.pointerEvents = 'auto';

            const pin = document.createElement('div');
            pin.style.width = '31px';
            pin.style.height = '31px';
            pin.style.borderRadius = '50% 50% 50% 0';
            pin.style.border = '2.5px solid white';
            pin.style.background = HT_ORANGE;
            pin.style.boxShadow = '0 5px 18px rgba(232,80,10,0.52)';
            pin.style.transform = 'rotate(-45deg)';
            pin.style.position = 'relative';
            pin.style.animation = 'pinPulse 1.8s ease-in-out infinite';
            pin.innerHTML = `<span style="position:absolute;left:50%;top:50%;width:9px;height:9px;border-radius:50%;background:white;transform:translate(-50%,-50%);"></span>`;

            wrap.appendChild(pin);
            wrap.onclick = (event) => {
              event.stopPropagation();
              onCityClick && onCityClick(d);
            };
            return wrap;
          }}
        />
      </div>

      {!ready && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#F3F4F6',
            borderRadius: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              border: `3px solid ${HT_BORDER}`,
              borderTopColor: HT_ORANGE,
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }}
          />
          <div style={{ color: HT_MUTED, fontSize: 13 }}>
            A carregar globo...
          </div>
        </div>
      )}

      <div
        style={{
          textAlign: 'center',
          color: HT_MUTED,
          fontSize: 11,
          marginTop: -8,
          paddingBottom: 8,
        }}
      >
        Arrasta para rodar · Toca num ponto{' '}
        <span style={{ color: HT_ORANGE }}>●</span> para ver atletas
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes pinPulse{0%,100%{filter:drop-shadow(0 0 0 rgba(232,80,10,0.16));}50%{filter:drop-shadow(0 0 9px rgba(232,80,10,0.58));}}`}</style>
    </div>
  );
}

// ─── DRAWER DE ATLETAS DA CIDADE ──────────────────────────────────────────────
function CityDrawer({ city, onClose }) {
  if (!city) return null;
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(17,24,39,0.35)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: HT_CARD,
          borderRadius: '20px 20px 0 0',
          border: `1px solid ${HT_BORDER}`,
          width: '100%',
          maxWidth: 430,
          margin: '0 auto',
          maxHeight: '72vh',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '12px 0 0',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 40,
              height: 4,
              background: '#D1D5DB',
              borderRadius: 2,
            }}
          />
        </div>
        <div
          style={{
            padding: '14px 20px 12px',
            borderBottom: `1px solid ${HT_BORDER}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ color: HT_TEXT, fontWeight: 800, fontSize: 16 }}>
              📍 {city.cidade}
            </div>
            <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
              {city.count} atleta{city.count > 1 ? 's' : ''} · {fmt(city.total)}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: HT_SOFT,
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 10,
              color: HT_MUTED,
              width: 34,
              height: 34,
              cursor: 'pointer',
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ overflowY: 'auto', flex: 1, padding: '4px 0 24px' }}>
          {city.players.map((p, i) => (
            <div
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '13px 20px',
                borderBottom:
                  i < city.players.length - 1
                    ? `1px solid ${HT_BORDER}`
                    : 'none',
              }}
            >
              <PlayerAvatar player={p} size={50} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    color: HT_TEXT,
                    fontWeight: 700,
                    fontSize: 14,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.nome}
                </div>
                <div
                  style={{
                    color: HT_MUTED,
                    fontSize: 12,
                    marginTop: 2,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.clube}
                </div>
                <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 1 }}>
                  {p.pais}
                </div>
              </div>
              <div
                style={{
                  color: HT_ORANGE,
                  fontWeight: 800,
                  fontSize: 14,
                  flexShrink: 0,
                }}
              >
                {fmtFee(p)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MODAL EDITAR / ADICIONAR ─────────────────────────────────────────────────
function PlayerModal({ player, roster = [], onSave, onClose }) {
  const [form, setForm] = useState(
    player || {
      nome: '',
      posicao: '',
      clube: '',
      cidade: '',
      pais: '',
      valor: '',
      moeda: 'EUR',
      foto: null,
    }
  );

  const [showAthleteDropdown, setShowAthleteDropdown] = useState(false);
  const fileRef = useRef();

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const athleteSuggestions = sortByName(roster)
    .filter((a) => normalizeText(a.nome).includes(normalizeText(form.nome)))
    .slice(0, 12);

  const selectAthlete = (athlete) => {
    setForm((f) => ({
      ...f,
      nome: athlete.nome,
      posicao: athlete.posicao || f.posicao,
      foto: athlete.foto || f.foto,
    }));
    setShowAthleteDropdown(false);
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => set('foto', ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (
      !form.nome ||
      !form.clube ||
      !form.cidade ||
      !form.pais ||
      !form.valor
    ) {
      alert('Preenche todos os campos.');
      return;
    }

    const coords = await resolveCityCoords(form.cidade, form.pais);

    if (!coords) {
      alert(
        'Não consegui reconhecer essa cidade. Confirma o nome da cidade e país.'
      );
      return;
    }

    onSave({
      ...form,
      cidade: coords.cidade || form.cidade,
      lat: coords.lat,
      lng: coords.lng,
      valor: parseFloat(form.valor),
      moeda: form.moeda || 'EUR',
      id: form.id || uid(),
    });
  };

  const inp = {
    width: '100%',
    boxSizing: 'border-box',
    background: HT_SOFT,
    border: `1px solid ${HT_BORDER}`,
    borderRadius: 10,
    padding: '11px 12px',
    fontSize: 16,
    color: HT_TEXT,
    outline: 'none',
  };

  const lbl = {
    display: 'block',
    color: HT_MUTED,
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 5,
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(17,24,39,0.42)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: '20px 20px 0 0',
          padding: 24,
          width: '100%',
          maxWidth: 520,
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            width: 40,
            height: 4,
            background: '#D1D5DB',
            borderRadius: 2,
            margin: '0 auto 22px',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div style={{ position: 'relative' }}>
            <PlayerAvatar player={form} size={68} />

            <button
              onClick={() => fileRef.current.click()}
              style={{
                position: 'absolute',
                bottom: -3,
                right: -3,
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: HT_ORANGE,
                border: `2.5px solid ${HT_CARD}`,
                color: '#fff',
                fontSize: 16,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                lineHeight: 1,
              }}
            >
              +
            </button>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              style={{ display: 'none' }}
            />
          </div>

          <div>
            <div style={{ color: HT_TEXT, fontWeight: 800, fontSize: 17 }}>
              {player?.id ? 'Editar Registo' : 'Novo Registo'}
            </div>

            <button
              onClick={() => fileRef.current.click()}
              style={{
                background: 'none',
                border: 'none',
                color: HT_ORANGE,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                padding: 0,
                marginTop: 5,
              }}
            >
              {form.foto ? 'Alterar foto ↗' : '+ Adicionar foto'}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div style={{ position: 'relative' }}>
            <label style={lbl}>Atleta</label>

            <input
              value={form.nome}
              onFocus={() => setShowAthleteDropdown(true)}
              onChange={(e) => {
                set('nome', e.target.value);
                setShowAthleteDropdown(true);
              }}
              placeholder="Escrever nome do atleta..."
              style={inp}
            />

            {showAthleteDropdown &&
              form.nome &&
              athleteSuggestions.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    left: 0,
                    right: 0,
                    zIndex: 200,
                    background: '#FFFFFF',
                    border: `1px solid ${HT_BORDER}`,
                    borderRadius: 12,
                    maxHeight: 220,
                    overflowY: 'auto',
                    boxShadow: '0 14px 30px rgba(17,24,39,0.16)',
                  }}
                >
                  {athleteSuggestions.map((a, index) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => selectAthlete(a)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        background: 'transparent',
                        border: 'none',
                        borderBottom:
                          index < athleteSuggestions.length - 1
                            ? `1px solid ${HT_BORDER}`
                            : 'none',
                        textAlign: 'left',
                        color: HT_TEXT,
                        fontSize: 14,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {a.nome}
                    </button>
                  ))}
                </div>
              )}

            {roster.length === 0 && (
              <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 6 }}>
                Cria primeiro o jogador na lista de jogadores.
              </div>
            )}
          </div>

          {[
            { key: 'clube', label: 'Clube', ph: 'Ex: Sporting CP' },
            { key: 'cidade', label: 'Cidade', ph: 'Ex: Lisboa' },
            { key: 'pais', label: 'País', ph: 'Ex: Portugal' },
          ].map((f) => (
            <div key={f.key}>
              <label style={lbl}>{f.label}</label>
              <input
                value={form[f.key]}
                onChange={(e) => set(f.key, e.target.value)}
                placeholder={f.ph}
                style={inp}
              />
            </div>
          ))}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 118px',
              gap: 10,
            }}
          >
            <div>
              <label style={lbl}>Agent Fee</label>
              <input
                type="number"
                value={form.valor}
                onChange={(e) => set('valor', e.target.value)}
                placeholder="Ex: 85000"
                style={inp}
              />
            </div>
            <div>
              <label style={lbl}>Moeda</label>
              <select
                value={form.moeda || 'EUR'}
                onChange={(e) => set('moeda', e.target.value)}
                style={{ ...inp, appearance: 'none' }}
              >
                <option value="EUR">EUR €</option>
                <option value="USD">USD $</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: 13,
              background: 'transparent',
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 12,
              color: HT_MUTED,
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Cancelar
          </button>

          <button
            onClick={handleSave}
            style={{
              flex: 2,
              padding: 13,
              background: HT_ORANGE,
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── KPI CARD ─────────────────────────────────────────────────────────────────
function KpiCard({ icon, label, value, sub }) {
  return (
    <div
      style={{
        background: HT_CARD,
        border: `1px solid ${HT_BORDER}`,
        borderRadius: 22,
        padding: '17px 16px',
        display: 'flex',
        boxShadow: '0 12px 30px rgba(17,24,39,0.06)',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <div style={{ fontSize: 20 }}>{icon}</div>
      <div
        style={{
          color: HT_MUTED,
          fontSize: 10,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {label}
      </div>
      <div
        style={{
          color: HT_TEXT,
          fontSize: 20,
          fontWeight: 900,
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ color: HT_ORANGE, fontSize: 11, fontWeight: 600 }}>
          {sub}
        </div>
      )}
    </div>
  );
}

// ─── PLAYER CARD ──────────────────────────────────────────────────────────────
function PlayerCard({ p, onEdit, onDelete }) {
  const [confirm, setConfirm] = useState(false);
  return (
    <div
      style={{
        background: HT_CARD,
        border: `1px solid ${HT_BORDER}`,
        borderRadius: 18,
        padding: '15px 16px',
        marginBottom: 14,
        boxShadow: '0 10px 26px rgba(17,24,39,0.06)',
      }}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <button
          onClick={() => onEdit(p)}
          title="Alterar foto / editar atleta"
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
          }}
        >
          <PlayerAvatar player={p} size={48} />
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              color: HT_TEXT,
              fontWeight: 700,
              fontSize: 14,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {p.nome}
          </div>
          <div
            style={{
              color: HT_MUTED,
              fontSize: 12,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {p.clube}
            {p.posicao ? ` · ${p.posicao}` : ''}
          </div>
          <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 2 }}>
            📍 {p.cidade}, {p.pais}
          </div>
        </div>
        <div
          style={{
            color: HT_ORANGE,
            fontWeight: 900,
            fontSize: 14,
            flexShrink: 0,
          }}
        >
          {fmtFee(p)}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <button
          onClick={() => onEdit(p)}
          style={{
            flex: 1,
            padding: '7px 0',
            background: 'rgba(59,130,246,0.12)',
            border: '1px solid rgba(59,130,246,0.3)',
            borderRadius: 10,
            color: '#60a5fa',
            fontWeight: 700,
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          Editar
        </button>
        {confirm ? (
          <>
            <button
              onClick={() => {
                onDelete(p.id);
                setConfirm(false);
              }}
              style={{
                flex: 1,
                padding: '7px 0',
                background: '#ef4444',
                border: 'none',
                borderRadius: 10,
                color: '#fff',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              Confirmar
            </button>
            <button
              onClick={() => setConfirm(false)}
              style={{
                padding: '7px 12px',
                background: 'transparent',
                border: `1px solid ${HT_BORDER}`,
                borderRadius: 10,
                color: HT_MUTED,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </>
        ) : (
          <button
            onClick={() => setConfirm(true)}
            style={{
              flex: 1,
              padding: '7px 0',
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.25)',
              borderRadius: 10,
              color: '#f87171',
              fontWeight: 700,
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Apagar
          </button>
        )}
      </div>
    </div>
  );
}

const getSeasonLabel = () => {
  const startYear = new Date().getFullYear();
  const endYearShort = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}/${endYearShort}`;
};

// ─── SECÇÕES ──────────────────────────────────────────────────────────────────
function OverviewSection({ contracts, roster, elite }) {
  const seasonLabel = getSeasonLabel();
  const total = contracts.reduce((s, p) => s + feeToEur(p), 0);
  const totalContratos = contracts.length;
  const totalAtletas = roster.length;
  const totalElite = elite.length;
  const recent = [...contracts]
    .sort(
      (a, b) =>
        (Number(b.createdAt) || Number(b.id) || 0) -
        (Number(a.createdAt) || Number(a.id) || 0)
    )
    .slice(0, 6);
  return (
    <div style={{ padding: '0 16px 100px' }}>
      <div style={{ marginBottom: 14 }}>
        <div style={{ color: HT_TEXT, fontWeight: 900, fontSize: 22 }}>
          Visão Geral
        </div>
      </div>

      <div
        style={{
          background:
            'linear-gradient(135deg, #111827 0%, #1F2937 58%, #E8500A 140%)',
          borderRadius: 24,
          padding: '18px 18px',
          marginBottom: 16,
          boxShadow: '0 18px 38px rgba(17,24,39,0.16)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -34,
            top: -34,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: 'rgba(232,80,10,0.22)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              color: 'rgba(255,255,255,0.72)',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Season Dashboard
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 22,
              fontWeight: 950,
              lineHeight: 1.08,
            }}
          >
            HoopTicket {seasonLabel}
          </div>
          <div
            style={{
              color: 'rgba(255,255,255,0.72)',
              fontSize: 12,
              marginTop: 7,
            }}
          >
            Gestão rápida de contratos, atletas e oportunidades Elite.
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          marginBottom: 20,
        }}
      >
        <KpiCard icon="💰" label="Agent Fees" value={fmt(total)} />
        <KpiCard icon="📄" label="Nº Contratos" value={totalContratos} />
        <KpiCard icon="🏀" label="Total de Atletas" value={totalAtletas} />
        <KpiCard icon="⭐" label="Elite Ticket" value={totalElite} />
      </div>
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 10px 26px rgba(17,24,39,0.05)',
        }}
      >
        <div
          style={{
            padding: '15px 16px',
            borderBottom: `1px solid ${HT_BORDER}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ color: HT_TEXT, fontWeight: 700, fontSize: 14 }}>
            Últimas Colocações
          </div>
          <div style={{ color: HT_MUTED, fontSize: 12 }}>
            últimas {recent.length}
          </div>
        </div>
        {recent.length === 0 ? (
          <div style={{ padding: '40px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🏀</div>
            <div style={{ color: HT_MUTED, fontSize: 14 }}>Sem colocações</div>
          </div>
        ) : (
          recent.map((p, i) => (
            <div
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                borderBottom:
                  i < recent.length - 1 ? `1px solid ${HT_BORDER}` : 'none',
              }}
            >
              <PlayerAvatar player={p} size={38} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    color: HT_TEXT,
                    fontWeight: 600,
                    fontSize: 13,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.nome}
                </div>
                <div
                  style={{
                    color: HT_MUTED,
                    fontSize: 11,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.clube} · {p.pais}
                </div>
              </div>
              <div
                style={{
                  color: HT_ORANGE,
                  fontWeight: 700,
                  fontSize: 13,
                  flexShrink: 0,
                }}
              >
                {fmtFee(p)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function MapSection({ filtered }) {
  const [cityDrawer, setCityDrawer] = useState(null);

  return (
    <div style={{ padding: '0 16px 100px' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ color: HT_TEXT, fontWeight: 900, fontSize: 22 }}>
          Mapa
        </div>
        <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
          Toca num pin para ver os atletas dessa cidade
        </div>
      </div>
      <div
        style={{
          background:
            'radial-gradient(circle at 50% 42%, #FFFFFF 0%, #F7FBFF 48%, #EEF3F8 100%)',
          border: `1px solid ${HT_BORDER}`,
          borderRadius: 28,
          overflow: 'hidden',
          padding: '4px 0 12px',
          minHeight: 390,
          width: '100%',
          boxSizing: 'border-box',
          boxShadow: '0 18px 42px rgba(17,24,39,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Globe3D players={filtered} onCityClick={setCityDrawer} />
      </div>
      {cityDrawer && (
        <CityDrawer city={cityDrawer} onClose={() => setCityDrawer(null)} />
      )}
    </div>
  );
}

function CountriesSection({ filtered }) {
  const byPais = Object.values(groupBy(filtered, 'pais', 'valor')).sort(
    (a, b) => b.total - a.total
  );
  return (
    <div style={{ padding: '0 16px 100px' }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: HT_TEXT, fontWeight: 900, fontSize: 22 }}>
          Por País
        </div>
        <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
          {byPais.length} países
        </div>
      </div>
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 10px 26px rgba(17,24,39,0.05)',
        }}
      >
        <div
          style={{
            padding: '15px 16px',
            borderBottom: `1px solid ${HT_BORDER}`,
          }}
        >
          <div style={{ color: HT_TEXT, fontWeight: 700, fontSize: 14 }}>
            🏆 Ranking
          </div>
        </div>
        {byPais.map((p, i) => (
          <div
            key={p.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              borderBottom:
                i < byPais.length - 1 ? `1px solid ${HT_BORDER}` : 'none',
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: i < 3 ? `${HT_ORANGE}18` : HT_SOFT,
                color: i < 3 ? HT_ORANGE : HT_MUTED,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: 13,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: HT_TEXT, fontWeight: 600, fontSize: 14 }}>
                {p.label}
              </div>
              <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 2 }}>
                {p.count} atleta{p.count > 1 ? 's' : ''}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: HT_ORANGE, fontWeight: 700, fontSize: 13 }}>
                {fmt(p.total)}
              </div>
              <div style={{ color: HT_MUTED, fontSize: 11 }}>
                média {fmt(p.total / p.count)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContractsSection({ filtered, onEdit, onDelete, onAdd }) {
  return (
    <div style={{ padding: '0 0 100px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
          padding: '0 16px',
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: HT_TEXT,
              fontWeight: 900,
              fontSize: 22,
            }}
          >
            <span style={{ fontSize: 22 }}>📄</span>
            <span>Contratos</span>
          </div>
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
            Atletas colocados · {filtered.length} contrato
            {filtered.length !== 1 ? 's' : ''}
          </div>
        </div>
        <button
          onClick={onAdd}
          style={{
            background: HT_ORANGE,
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontWeight: 800,
            fontSize: 13,
            padding: '10px 16px',
            cursor: 'pointer',
          }}
        >
          + Contrato
        </button>
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '36px 16px',
            margin: '0 16px',
            background: HT_CARD,
            border: `1px solid ${HT_BORDER}`,
            borderRadius: 18,
          }}
        >
          <div style={{ fontSize: 42, marginBottom: 10 }}>📄</div>
          <div style={{ color: HT_TEXT, fontWeight: 800, fontSize: 15 }}>
            Sem contratos ainda
          </div>
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 4 }}>
            Quando registares uma colocação, aparece aqui.
          </div>
        </div>
      ) : (
        <div style={{ padding: '0 16px', display: 'grid', gap: 2 }}>
          {filtered.map((p) => (
            <PlayerCard key={p.id} p={p} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

function RosterModal({ athlete, onSave, onClose, title }) {
  const [form, setForm] = useState(
    athlete || { id: null, nome: '', posicao: '', foto: null }
  );
  const fileRef = useRef(null);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => set('foto', ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!form.nome.trim()) {
      alert('Coloca o nome do jogador.');
      return;
    }
    onSave({
      ...form,
      id: form.id || uid(),
      nome: form.nome.trim(),
      posicao: form.posicao.trim(),
      foto: form.foto || null,
    });
  };

  const inp = {
    width: '100%',
    boxSizing: 'border-box',
    background: HT_SOFT,
    border: `1px solid ${HT_BORDER}`,
    borderRadius: 12,
    padding: '12px 13px',
    fontSize: 16,
    color: HT_TEXT,
    outline: 'none',
  };
  const lbl = {
    display: 'block',
    color: HT_MUTED,
    fontSize: 11,
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 6,
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        background: 'rgba(17,24,39,0.42)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: '22px 22px 0 0',
          padding: 24,
          width: '100%',
          maxWidth: 520,
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 -18px 45px rgba(17,24,39,0.16)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            width: 40,
            height: 4,
            background: '#D1D5DB',
            borderRadius: 2,
            margin: '0 auto 22px',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div style={{ position: 'relative' }}>
            <PlayerAvatar
              player={{ nome: form.nome || 'Jogador', foto: form.foto }}
              size={72}
            />
            <button
              onClick={() => fileRef.current?.click()}
              style={{
                position: 'absolute',
                bottom: -3,
                right: -3,
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: HT_ORANGE,
                border: `2.5px solid ${HT_CARD}`,
                color: '#fff',
                fontSize: 17,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                lineHeight: 1,
              }}
            >
              +
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              style={{ display: 'none' }}
            />
          </div>
          <div>
            <div style={{ color: HT_TEXT, fontWeight: 900, fontSize: 18 }}>
              {athlete?.id
                ? `Editar — ${title || 'Jogador'}`
                : `Novo — ${title || 'Jogador'}`}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              style={{
                background: 'none',
                border: 'none',
                color: HT_ORANGE,
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                padding: 0,
                marginTop: 5,
              }}
            >
              {form.foto ? 'Alterar foto ↗' : '+ Adicionar foto'}
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 13 }}>
          <div>
            <label style={lbl}>Nome do jogador</label>
            <input
              value={form.nome}
              onChange={(e) => set('nome', e.target.value)}
              placeholder="Ex: Norman Domingos"
              style={inp}
            />
          </div>
          <div>
            <label style={lbl}>Posição</label>
            <select
              value={form.posicao}
              onChange={(e) => set('posicao', e.target.value)}
              style={{ ...inp, appearance: 'none' }}
            >
              <option value="">Selecionar posição...</option>
              <option value="Point Guard">Point Guard</option>
              <option value="Shooting Guard">Shooting Guard</option>
              <option value="Small Forward">Small Forward</option>
              <option value="Power Forward">Power Forward</option>
              <option value="Center">Center</option>
              <option value="Combo Guard">Combo Guard</option>
              <option value="Forward">Forward</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: 13,
              background: 'transparent',
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 12,
              color: HT_MUTED,
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            style={{
              flex: 2,
              padding: 13,
              background: HT_ORANGE,
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              fontWeight: 900,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Guardar Jogador
          </button>
        </div>
      </div>
    </div>
  );
}

function RosterCard({ athlete, onEdit, onDelete }) {
  return (
    <div
      style={{
        background: HT_CARD,
        border: `1px solid ${HT_BORDER}`,
        borderRadius: 18,
        padding: 14,
        marginBottom: 10,
        boxShadow: '0 10px 24px rgba(17,24,39,0.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <PlayerAvatar player={athlete} size={44} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              color: HT_TEXT,
              fontWeight: 800,
              fontSize: 14,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {athlete.nome}
          </div>
          <div
            style={{
              color: athlete.posicao ? HT_ORANGE : HT_MUTED,
              fontSize: 12,
              fontWeight: 700,
              marginTop: 2,
            }}
          >
            {athlete.posicao || 'Sem posição'}
          </div>
        </div>
        <button
          onClick={() => onEdit(athlete)}
          style={{
            background: HT_SOFT,
            border: `1px solid ${HT_BORDER}`,
            borderRadius: 10,
            padding: '8px 10px',
            color: HT_TEXT,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(athlete.id)}
          style={{
            background: '#fee2e2',
            border: '1px solid #fecaca',
            borderRadius: 10,
            padding: '8px 10px',
            color: '#dc2626',
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
}

function PlayersSection({
  roster,
  search,
  onAddRoster,
  onEditRoster,
  onDeleteRoster,
}) {
  const q = normalizeText(search || '');
  const sortedRoster = sortByName(
    roster.filter(
      (a) =>
        !q ||
        normalizeText(a.nome).includes(q) ||
        normalizeText(a.posicao || '').includes(q)
    )
  );

  return (
    <div style={{ padding: '0 16px 100px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: HT_TEXT,
              fontWeight: 900,
              fontSize: 22,
            }}
          >
            <span style={{ fontSize: 24 }}>🏀</span>
            <span>Jogadores</span>
          </div>
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
            Lista completa · {sortedRoster.length} de {roster.length} jogadores
          </div>
        </div>
        <button
          onClick={onAddRoster}
          style={{
            background: HT_ORANGE,
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontWeight: 800,
            fontSize: 13,
            padding: '10px 16px',
            cursor: 'pointer',
          }}
        >
          + Jogador
        </button>
      </div>
      <div style={{ marginBottom: 22 }}>
        {sortedRoster.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '36px 0',
              background: HT_CARD,
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 18,
            }}
          >
            <div style={{ fontSize: 42, marginBottom: 10 }}>🏀</div>
            <div style={{ color: HT_MUTED, fontSize: 14 }}>
              {search
                ? 'Sem jogadores para essa pesquisa'
                : 'Ainda não tens jogadores na lista'}
            </div>
          </div>
        ) : (
          sortedRoster.map((a) => (
            <RosterCard
              key={a.id}
              athlete={a}
              onEdit={onEditRoster}
              onDelete={onDeleteRoster}
            />
          ))
        )}
      </div>
    </div>
  );
}

// ─── ELITE TICKET SECTION ─────────────────────────────────────────────────────
function EliteSection({
  elite,
  search,
  onAddElite,
  onEditElite,
  onDeleteElite,
}) {
  const q = normalizeText(search || '');
  const sorted = sortByName(
    elite.filter(
      (a) =>
        !q ||
        normalizeText(a.nome).includes(q) ||
        normalizeText(a.posicao || '').includes(q)
    )
  );
  return (
    <div style={{ padding: '0 0 100px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
          padding: '0 16px',
        }}
      >
        <div>
          <div style={{ color: HT_TEXT, fontWeight: 900, fontSize: 22 }}>
            ⭐ Elite Ticket
          </div>
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
            {sorted.length} jogador{sorted.length !== 1 ? 'es' : ''}
          </div>
        </div>
        <button
          onClick={onAddElite}
          style={{
            background: HT_ORANGE,
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontWeight: 800,
            fontSize: 13,
            padding: '10px 16px',
            cursor: 'pointer',
          }}
        >
          + Jogador
        </button>
      </div>
      <div style={{ padding: '0 16px' }}>
        {sorted.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '36px 0',
              background: HT_CARD,
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 18,
            }}
          >
            <div style={{ fontSize: 42, marginBottom: 10 }}>⭐</div>
            <div style={{ color: HT_MUTED, fontSize: 14 }}>
              {search
                ? 'Sem jogadores para essa pesquisa'
                : 'Ainda não tens jogadores no Elite Ticket'}
            </div>
          </div>
        ) : (
          sorted.map((a) => (
            <RosterCard
              key={a.id}
              athlete={a}
              onEdit={onEditElite}
              onDelete={onDeleteElite}
            />
          ))
        )}
      </div>
    </div>
  );
}

// ─── PERSISTÊNCIA LOCAL ───────────────────────────────────────────────────────
// Aumenta este número quando quiseres forçar dados novos e limpar o localStorage.
const STORAGE_VERSION = 1;
const STORAGE_KEY = 'hoopticket-app-state';

const getInitialState = () => {
  const defaults = {
    players: DEMO_PLAYERS,
    roster: sortByName(DEMO_ROSTER),
    elite: sortByName(DEMO_ELITE),
  };

  if (typeof window === 'undefined') return defaults;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const stored = JSON.parse(raw);
    if (stored?.version !== STORAGE_VERSION) {
      window.localStorage.removeItem(STORAGE_KEY);
      return defaults;
    }

    return {
      players: Array.isArray(stored.players)
        ? stored.players
        : defaults.players,
      roster: Array.isArray(stored.roster)
        ? sortByName(stored.roster)
        : defaults.roster,
      elite: Array.isArray(stored.elite)
        ? sortByName(stored.elite)
        : defaults.elite,
    };
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return defaults;
  }
};

// ─── NAV + APP ────────────────────────────────────────────────────────────────
const NAV = [
  { id: 'overview', icon: '📊', label: 'Geral' },
  { id: 'contracts', icon: '📄', label: 'Contratos' },
  { id: 'map', icon: '🌍', label: 'Mapa' },
  { id: 'elite', icon: '⭐', label: 'Elite' },
  { id: 'players', icon: '🏀', label: 'Jogadores' },
];

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(e) {
    return { error: e };
  }
  render() {
    if (this.state.error)
      return (
        <div
          style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
          <div
            style={{
              fontWeight: 800,
              fontSize: 18,
              color: '#111',
              marginBottom: 8,
            }}
          >
            Algo correu mal
          </div>
          <div style={{ color: '#6B7280', fontSize: 13, marginBottom: 20 }}>
            {this.state.error?.message}
          </div>
          <button
            onClick={() => this.setState({ error: null })}
            style={{
              background: '#E8500A',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              padding: '12px 24px',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Tentar de novo
          </button>
        </div>
      );
    return this.props.children;
  }
}

export default function App() {
  const [section, setSection] = useState('overview');
  const [initialState] = useState(getInitialState);
  const [players, setPlayers] = useState(() => initialState.players);
  const [roster, setRoster] = useState(() => initialState.roster);

  // Injectar ícone HoopTicket no separador do browser / app
  useEffect(() => {
    const existing = document.querySelector("link[rel~='icon']");
    const link = existing || document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = `data:image/png;base64,${LOGO_B64}`;
    if (!existing) document.head.appendChild(link);
    // Apple touch icon para ecrã inicial iOS
    const appleLink =
      document.querySelector("link[rel='apple-touch-icon']") ||
      document.createElement('link');
    appleLink.rel = 'apple-touch-icon';
    appleLink.href = `data:image/png;base64,${LOGO_B64}`;
    if (!document.querySelector("link[rel='apple-touch-icon']"))
      document.head.appendChild(appleLink);
    document.title = 'HoopTicket';
  }, []);
  const [modal, setModal] = useState(null);
  const [rosterModal, setRosterModal] = useState(null);
  const [eliteModal, setEliteModal] = useState(null);
  const [elite, setElite] = useState(() => initialState.elite);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: STORAGE_VERSION,
        players,
        roster,
        elite,
      })
    );
  }, [players, roster, elite]);

  const filtered = useMemo(() => {
    const q = normalizeText(search || '');
    const result = !q
      ? players
      : players.filter(
          (p) =>
            normalizeText(p.nome).includes(q) ||
            normalizeText(p.pais).includes(q) ||
            normalizeText(p.clube || '').includes(q) ||
            normalizeText(p.posicao || '').includes(q)
        );
    return sortByName(result);
  }, [players, search]);

  const handleSave = (p) => {
    setPlayers((prev) => {
      const existing = prev.find((x) => x.id === p.id);
      const saved = {
        ...p,
        createdAt: existing?.createdAt || p.createdAt || Date.now(),
      };
      return sortByName(
        existing
          ? prev.map((x) => (x.id === p.id ? saved : x))
          : [...prev, saved]
      );
    });
    setModal(null);
  };
  const handleDelete = (id) =>
    setPlayers((prev) => prev.filter((x) => x.id !== id));
  const addRoster = () => setRosterModal({ mode: 'add' });
  const editRoster = (a) => setRosterModal({ mode: 'edit', athlete: a });
  const saveRoster = (a) => {
    setRoster((prev) =>
      sortByName(
        prev.find((x) => x.id === a.id)
          ? prev.map((x) => (x.id === a.id ? a : x))
          : [...prev, a]
      )
    );
    setRosterModal(null);
  };
  const deleteRoster = (id) =>
    setRoster((prev) => prev.filter((x) => x.id !== id));
  const addElite = () => setEliteModal({ mode: 'add' });
  const editElite = (a) => setEliteModal({ mode: 'edit', athlete: a });
  const saveElite = (a) => {
    setElite((prev) =>
      sortByName(
        prev.find((x) => x.id === a.id)
          ? prev.map((x) => (x.id === a.id ? a : x))
          : [...prev, a]
      )
    );
    setEliteModal(null);
  };
  const deleteElite = (id) =>
    setElite((prev) => prev.filter((x) => x.id !== id));

  return (
    <div
      style={{
        background: HT_DARK,
        minHeight: '100vh',
        width: '100%',
        maxWidth: 430,
        margin: '0 auto',
        overflowX: 'hidden',
        fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
      }}
    >
      {/* Header — posição fixa, largura sempre igual ao container */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          left: 0,
          right: 0,
          width: '100%',
          boxSizing: 'border-box',
          background: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${HT_BORDER}`,
          boxShadow: '0 8px 24px rgba(17,24,39,0.04)',
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <HoopTicketLogo size={62} />
        <div style={{ flex: 1 }}>
          <div style={{ lineHeight: 1 }}>
            <span style={{ color: HT_ORANGE, fontWeight: 900, fontSize: 17 }}>
              HOOP
            </span>
            <span style={{ color: HT_TEXT, fontWeight: 900, fontSize: 17 }}>
              TICKET
            </span>
          </div>
          <div
            style={{
              color: HT_MUTED,
              fontSize: 10,
              marginTop: 3,
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            Agent Dashboard · Portugal
          </div>
        </div>
        <button
          onClick={() => setShowSearch((s) => !s)}
          style={{
            background: showSearch ? `${HT_ORANGE}20` : HT_SOFT,
            border: `1px solid ${showSearch ? HT_ORANGE : HT_BORDER}`,
            borderRadius: 12,
            width: 42,
            height: 42,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            cursor: 'pointer',
          }}
        >
          🔍
        </button>
      </div>

      {showSearch && (
        <div
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '10px 16px',
            background: HT_DARK,
            borderBottom: `1px solid ${HT_BORDER}`,
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar atleta, clube, país ou posição..."
            style={{
              width: '100%',
              boxSizing: 'border-box',
              background: HT_SOFT,
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 10,
              padding: '10px 14px',
              color: HT_TEXT,
              fontSize: 16,
              outline: 'none',
            }}
          />
          {search && (
            <div style={{ color: HT_MUTED, fontSize: 12, marginTop: 6 }}>
              {filtered.length} resultado{filtered.length !== 1 ? 's' : ''} para
              "{search}"
            </div>
          )}
        </div>
      )}

      <div style={{ paddingTop: 16 }}>
        {section === 'overview' && (
          <OverviewSection
            contracts={players}
            filtered={filtered}
            roster={roster}
            elite={elite}
          />
        )}
        {section === 'map' && <MapSection filtered={filtered} />}
        {section === 'elite' && (
          <EliteSection
            elite={elite}
            search={search}
            onAddElite={addElite}
            onEditElite={editElite}
            onDeleteElite={deleteElite}
          />
        )}
        {section === 'contracts' && (
          <ContractsSection
            filtered={filtered}
            onAdd={() => setModal({ mode: 'add' })}
            onEdit={(p) => setModal({ mode: 'edit', player: p })}
            onDelete={handleDelete}
          />
        )}
        {section === 'players' && (
          <PlayersSection
            roster={roster}
            search={search}
            onAddRoster={addRoster}
            onEditRoster={editRoster}
            onDeleteRoster={deleteRoster}
          />
        )}
      </div>

      {/* Bottom nav */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 430,
          boxSizing: 'border-box',
          background: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(16px)',
          borderTop: `1px solid ${HT_BORDER}`,
          display: 'flex',
          padding: '8px 0 14px',
          zIndex: 50,
        }}
      >
        {NAV.map((n) => (
          <button
            key={n.id}
            onClick={() => setSection(n.id)}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              padding: '6px 0',
            }}
          >
            <div
              style={{
                fontSize: 22,
                filter: section === n.id ? 'none' : 'grayscale(1) opacity(0.4)',
              }}
            >
              {n.icon}
            </div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: section === n.id ? HT_ORANGE : HT_MUTED,
              }}
            >
              {n.label}
            </div>
            {section === n.id && (
              <div
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  background: HT_ORANGE,
                  marginTop: -2,
                }}
              />
            )}
          </button>
        ))}
      </div>

      {modal && (
        <ErrorBoundary>
          <PlayerModal
            player={modal.mode === 'edit' ? modal.player : null}
            roster={sortByName([...roster, ...elite])}
            onSave={handleSave}
            onClose={() => setModal(null)}
          />
        </ErrorBoundary>
      )}
      {rosterModal && (
        <ErrorBoundary>
          <RosterModal
            athlete={rosterModal.mode === 'edit' ? rosterModal.athlete : null}
            onSave={saveRoster}
            onClose={() => setRosterModal(null)}
          />
        </ErrorBoundary>
      )}
      {eliteModal && (
        <ErrorBoundary>
          <RosterModal
            athlete={eliteModal.mode === 'edit' ? eliteModal.athlete : null}
            onSave={saveElite}
            onClose={() => setEliteModal(null)}
            title="Elite Ticket"
          />
        </ErrorBoundary>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800;900&display=swap');
        *{-webkit-tap-highlight-color:transparent;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-thumb{background:#D1D5DB;border-radius:2px;}
        input::placeholder{color:#9CA3AF;}
        button:active{opacity:0.8;}
      `}</style>
    </div>
  );
}
