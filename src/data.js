// Real assets pulled from the current victoryfantasyleague.com site (guaranteed to load).
export const ASSETS = {
  logo: 'https://victoryfantasyleague.com/_assets/media/6c1f3d00c9b1a65e1030b62b9fa54afc.png', // shield + helmet crest (transparent)
  banner: 'https://victoryfantasyleague.com/_assets/media/8bd24d6d8097076fffa47e06bb71af7a.jpg', // crest on cinematic red
  team: 'https://victoryfantasyleague.com/_assets/media/680a44c5bdd24feaaa8e6e74b8c870cf.png', // managers group photo (people in top band)
  field: 'https://victoryfantasyleague.com/_assets/media/caca57479c5f5727aa46d98c527a5fa2.jpg', // football scrum on grass
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Who We Are', to: '/who-we-are' },
  { label: "Champions' Hall", to: '/champions-hall' },
  { label: 'Standings', to: '/standings' },
  { label: 'Bylaws', to: '/bylaws' },
  { label: 'Events', to: '/events' },
]

// NOTE: sample data below — swap for real league records.
export const CHAMPIONS = [
  { year: 2024, team: 'Gridiron Reapers', manager: 'Manager Name', record: '12–2', note: 'Back-to-back finals appearance.' },
  { year: 2023, team: 'Valhalla Vipers', manager: 'Manager Name', record: '11–3', note: 'Highest single-week score in league history.' },
  { year: 2022, team: 'Iron Legion', manager: 'Manager Name', record: '10–4', note: 'Won it all as the #4 seed.' },
  { year: 2021, team: 'Freedom Fangs', manager: 'Manager Name', record: '11–3', note: 'Undefeated through the playoffs.' },
  { year: 2020, team: 'Courage Kings', manager: 'Manager Name', record: '9–5', note: 'The great comeback season.' },
  { year: 2019, team: 'Founding Warriors', manager: 'Manager Name', record: '10–4', note: 'The dynasty begins.' },
]

export const STANDINGS = [
  { rank: 1, team: 'Gridiron Reapers', w: 9, l: 2, pf: 1284, pa: 1042, streak: 'W4' },
  { rank: 2, team: 'Valhalla Vipers', w: 8, l: 3, pf: 1251, pa: 1098, streak: 'W2' },
  { rank: 3, team: 'Iron Legion', w: 8, l: 3, pf: 1199, pa: 1120, streak: 'L1' },
  { rank: 4, team: 'Freedom Fangs', w: 7, l: 4, pf: 1188, pa: 1134, streak: 'W1' },
  { rank: 5, team: 'Courage Kings', w: 6, l: 5, pf: 1150, pa: 1161, streak: 'W3' },
  { rank: 6, team: 'Star-Spangled Blitz', w: 6, l: 5, pf: 1132, pa: 1177, streak: 'L2' },
  { rank: 7, team: 'Eagle Strike', w: 5, l: 6, pf: 1104, pa: 1189, streak: 'W1' },
  { rank: 8, team: 'Liberty Maulers', w: 5, l: 6, pf: 1088, pa: 1201, streak: 'L1' },
  { rank: 9, team: 'Patriot Storm', w: 4, l: 7, pf: 1041, pa: 1224, streak: 'L3' },
  { rank: 10, team: 'Anthem Avengers', w: 3, l: 8, pf: 998, pa: 1258, streak: 'L2' },
]

export const BYLAWS = [
  {
    n: 'I', title: 'The Commissioner',
    body: "The Commissioner holds final authority over all league matters. Rulings are made in the interest of competitive purity, parity, and the good of the league. His judgment is absolute, yet perfectly fair — every manager is equal under these bylaws.",
  },
  {
    n: 'II', title: 'League Membership',
    body: 'The league consists of committed managers who honor the game. Dues are set annually and must be paid before the draft. A manager who abandons their roster mid-season forfeits standing and may be replaced.',
  },
  {
    n: 'III', title: 'The Draft',
    body: 'Draft order is determined by the Commissioner via a fair, transparent method. All managers must attend Draft Day in person or by proxy. The draft is the founding ritual of every season — legends are made here.',
  },
  {
    n: 'IV', title: 'Trades & Waivers',
    body: 'All trades are reviewed for competitive integrity and may be vetoed for collusion. Waiver claims are processed on the league schedule. Waiver wires obey without hesitation.',
  },
  {
    n: 'V', title: 'Scoring & Matchups',
    body: 'Scoring settings are ratified before the season and cannot be changed mid-year. Weekly matchups are locked at kickoff. Ties are broken by bench points, then by total season points.',
  },
  {
    n: 'VI', title: 'Playoffs & The Trophy',
    body: 'The top six teams advance to the playoffs. The champion is crowned in the final and their name is engraved forever in the Halls of Valhalla. Championships are earned, not given.',
  },
  {
    n: 'VII', title: 'Conduct & Corrections',
    body: 'Those who follow the rules are rewarded; those who do not are corrected swiftly for the good of the league. Trash talk is encouraged. Poor sportsmanship is not. This is the way.',
  },
]

export const EVENTS = [
  { date: 'AUG 24', month: 'Preseason', title: 'Draft Day', desc: 'The season is forged. In-person draft, food, and first-round trash talk.', tag: 'Marquee' },
  { date: 'SEP 07', month: 'Week 1', title: 'Kickoff Sunday', desc: 'Opening week matchups go live. Let the campaign for glory begin.', tag: 'Game Day' },
  { date: 'NOV 30', month: 'Week 13', title: 'Rivals Week', desc: 'The fiercest grudge matchups of the year. Bragging rights on the line.', tag: 'Rivalry' },
  { date: 'DEC 21', month: 'Playoffs', title: 'The Gauntlet Begins', desc: 'Top six seeds enter. Only one leaves a legend.', tag: 'Playoffs' },
  { date: 'JAN 04', month: 'Final', title: 'The Victory Bowl', desc: 'The championship. A name gets engraved in Valhalla forever.', tag: 'Championship' },
  { date: 'FEB 15', month: 'Offseason', title: 'Awards Banquet', desc: 'Trophy presentation, superlatives, and the crowning of the champion.', tag: 'Ceremony' },
]
