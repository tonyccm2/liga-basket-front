// Datos de ejemplo (ficticios) con la misma forma que las tablas de la BD.
// Se reemplazan por la API real en src/lib/api.ts; las páginas no cambian.
import type {
  Category,
  Gender,
  League,
  Match,
  News,
  Player,
  PlayerMatchStats,
  Team,
  TeamCategory,
  Tourney,
  TourneyCategory,
} from './types'

export const leagues: League[] = [
  {
    id: 'l1',
    slug: 'liga-saylla',
    name: 'Liga de Básquet de Saylla',
    description: 'Liga distrital con categorías Superior y Sub-17, en ramas de varones y mujeres.',
  },
  {
    id: 'l2',
    slug: 'liga-cusco',
    name: 'Liga Distrital del Cusco',
    description: 'Próximamente en la plataforma.',
  },
]

export const categories: Category[] = [
  { id: 'c-sup', name: 'Superior' },
  { id: 'c-s17', name: 'Sub-17' },
]

export const genders: Gender[] = [
  { id: 'g-v', name: 'Varones' },
  { id: 'g-m', name: 'Mujeres' },
]

export const tourneys: Tourney[] = [
  {
    id: 't1',
    slug: 'apertura-2026',
    leagueId: 'l1',
    name: 'Torneo Apertura 2026',
    startDate: '2026-11-01',
    endDate: '2026-12-20',
    status: 'en_curso',
  },
  {
    id: 't2',
    slug: 'clausura-2027',
    leagueId: 'l1',
    name: 'Torneo Clausura 2027',
    startDate: '2027-03-01',
    endDate: '2027-06-30',
    status: 'programado',
  },
]

export const tourneyCategories: TourneyCategory[] = [
  { id: 'tc1', tourneyId: 't1', categoryId: 'c-sup', genderId: 'g-v' },
  { id: 'tc2', tourneyId: 't1', categoryId: 'c-sup', genderId: 'g-m' },
  { id: 'tc3', tourneyId: 't1', categoryId: 'c-s17', genderId: 'g-v' },
]

export const teams: Team[] = [
  { id: 'hal', slug: 'halcones', leagueId: 'l1', name: 'Halcones de Saylla', shortName: 'HAL', foundedYear: 2012 },
  { id: 'pum', slug: 'pumas', leagueId: 'l1', name: 'Pumas del Sur', shortName: 'PUM', foundedYear: 2015 },
  { id: 'con', slug: 'condores', leagueId: 'l1', name: 'Cóndores BC', shortName: 'CON', foundedYear: 2009 },
  { id: 'vic', slug: 'vicunas', leagueId: 'l1', name: 'Vicuñas Basket', shortName: 'VIC', foundedYear: 2018 },
]

export const teamCategories: TeamCategory[] = [
  { id: 'hal-v', teamId: 'hal', categoryId: 'c-sup', genderId: 'g-v' },
  { id: 'pum-v', teamId: 'pum', categoryId: 'c-sup', genderId: 'g-v' },
  { id: 'con-v', teamId: 'con', categoryId: 'c-sup', genderId: 'g-v' },
  { id: 'vic-v', teamId: 'vic', categoryId: 'c-sup', genderId: 'g-v' },
  { id: 'hal-m', teamId: 'hal', categoryId: 'c-sup', genderId: 'g-m' },
  { id: 'pum-m', teamId: 'pum', categoryId: 'c-sup', genderId: 'g-m' },
  { id: 'hal-s17', teamId: 'hal', categoryId: 'c-s17', genderId: 'g-v' },
]

const p = (
  id: string,
  firstName: string,
  lastName: string,
  position: Player['position'],
  teamCategoryId: string,
  jerseyNumber: number,
  height?: number,
): Player => ({
  id,
  slug: `${firstName}-${lastName}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, '-'),
  firstName,
  lastName,
  position,
  height,
  nationality: 'Perú',
  teamCategoryId,
  jerseyNumber,
})

export const players: Player[] = [
  p('p1', 'Diego', 'Quispe', 'Base', 'hal-v', 7, 1.78),
  p('p2', 'Renzo', 'Huamán', 'Alero', 'hal-v', 11, 1.88),
  p('p3', 'Marco', 'Condori', 'Pívot', 'hal-v', 23, 1.98),
  p('p4', 'Luis', 'Mamani', 'Escolta', 'pum-v', 3, 1.82),
  p('p5', 'Jorge', 'Ccahuana', 'Ala-pívot', 'pum-v', 14, 1.93),
  p('p6', 'Kevin', 'Apaza', 'Base', 'pum-v', 5, 1.75),
  p('p7', 'Álvaro', 'Puma', 'Alero', 'con-v', 9, 1.86),
  p('p8', 'Óscar', 'Ttito', 'Pívot', 'con-v', 31, 2.01),
  p('p9', 'Bruno', 'Sallo', 'Escolta', 'con-v', 2, 1.80),
  p('p10', 'Iván', 'Yupanqui', 'Base', 'vic-v', 10, 1.77),
  p('p11', 'Raúl', 'Choque', 'Ala-pívot', 'vic-v', 15, 1.92),
  p('p12', 'César', 'Inca', 'Alero', 'vic-v', 8, 1.87),
  p('p13', 'Lucía', 'Quispe', 'Base', 'hal-m', 4, 1.65),
  p('p14', 'Andrea', 'Huillca', 'Alero', 'hal-m', 12, 1.72),
  p('p15', 'Rosa', 'Cusi', 'Pívot', 'hal-m', 21, 1.80),
  p('p16', 'Milagros', 'Paucar', 'Escolta', 'pum-m', 6, 1.68),
  p('p17', 'Sofía', 'Ayma', 'Ala-pívot', 'pum-m', 13, 1.76),
  p('p18', 'Carla', 'Tupa', 'Base', 'pum-m', 1, 1.63),
  p('p19', 'Mateo', 'Quispe', 'Escolta', 'hal-s17', 17, 1.74),
]

const baseMatches: Omit<Match, 'homeScore' | 'awayScore'>[] = [
  { id: 'm1', tourneyCategoryId: 'tc1', homeTeamCategoryId: 'hal-v', awayTeamCategoryId: 'pum-v', round: 'Fecha 1', scheduledAt: '2026-11-07T16:00:00-05:00', venue: 'Coliseo Municipal de Saylla', status: 'finalizado' },
  { id: 'm2', tourneyCategoryId: 'tc1', homeTeamCategoryId: 'con-v', awayTeamCategoryId: 'vic-v', round: 'Fecha 1', scheduledAt: '2026-11-07T18:00:00-05:00', venue: 'Coliseo Municipal de Saylla', status: 'finalizado' },
  { id: 'm3', tourneyCategoryId: 'tc1', homeTeamCategoryId: 'hal-v', awayTeamCategoryId: 'con-v', round: 'Fecha 2', scheduledAt: '2026-11-14T16:00:00-05:00', venue: 'Losa Deportiva San Sebastián', status: 'finalizado' },
  { id: 'm4', tourneyCategoryId: 'tc1', homeTeamCategoryId: 'pum-v', awayTeamCategoryId: 'vic-v', round: 'Fecha 2', scheduledAt: '2026-11-14T18:00:00-05:00', venue: 'Losa Deportiva San Sebastián', status: 'finalizado' },
  { id: 'm5', tourneyCategoryId: 'tc1', homeTeamCategoryId: 'hal-v', awayTeamCategoryId: 'vic-v', round: 'Fecha 3', scheduledAt: '2026-11-28T16:00:00-05:00', venue: 'Coliseo Municipal de Saylla', status: 'programado' },
  { id: 'm6', tourneyCategoryId: 'tc1', homeTeamCategoryId: 'pum-v', awayTeamCategoryId: 'con-v', round: 'Fecha 3', scheduledAt: '2026-11-28T18:00:00-05:00', venue: 'Coliseo Municipal de Saylla', status: 'programado' },
  { id: 'm7', tourneyCategoryId: 'tc2', homeTeamCategoryId: 'hal-m', awayTeamCategoryId: 'pum-m', round: 'Fecha 1', scheduledAt: '2026-11-08T10:00:00-05:00', venue: 'Coliseo Municipal de Saylla', status: 'finalizado' },
  { id: 'm8', tourneyCategoryId: 'tc2', homeTeamCategoryId: 'pum-m', awayTeamCategoryId: 'hal-m', round: 'Fecha 2', scheduledAt: '2026-11-29T10:00:00-05:00', venue: 'Losa Deportiva San Sebastián', status: 'programado' },
]

// ---- Estadísticas generadas de forma determinista (mismo resultado en cada build) ----
function seeded(seed: string) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return (min: number, max: number) => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    const r = ((h ^= h >>> 16) >>> 0) / 4294967296
    return Math.floor(min + r * (max - min + 1))
  }
}

export const playerMatchStats: PlayerMatchStats[] = baseMatches
  .filter((m) => m.status === 'finalizado')
  .flatMap((m) =>
    [m.homeTeamCategoryId, m.awayTeamCategoryId].flatMap((tcId) =>
      players
        .filter((pl) => pl.teamCategoryId === tcId)
        .map((pl) => {
          const r = seeded(`${m.id}-${pl.id}`)
          return {
            matchId: m.id,
            playerId: pl.id,
            teamCategoryId: tcId,
            minutes: r(18, 36),
            points: r(4, 26),
            rebounds: r(1, 12),
            assists: r(0, 8),
            steals: r(0, 4),
            blocks: r(0, 3),
            fouls: r(0, 5),
          }
        }),
    ),
  )

const teamPoints = (matchId: string, teamCategoryId: string) =>
  playerMatchStats
    .filter((s) => s.matchId === matchId && s.teamCategoryId === teamCategoryId)
    .reduce((acc, s) => acc + s.points, 0)

// El marcador sale de la suma de los jugadores, así todo es consistente.
export const matches: Match[] = baseMatches.map((m) => ({
  ...m,
  homeScore: m.status === 'finalizado' ? teamPoints(m.id, m.homeTeamCategoryId) : null,
  awayScore: m.status === 'finalizado' ? teamPoints(m.id, m.awayTeamCategoryId) : null,
}))

export const news: News[] = [
  {
    id: 'n1',
    slug: 'arranca-el-apertura-2026',
    leagueId: 'l1',
    tourneyId: 't1',
    title: '¡Arrancó el Torneo Apertura 2026!',
    summary: 'Cuatro clubes en Superior Varones y dos en Superior Mujeres abrieron la temporada en el Coliseo Municipal.',
    body:
      'El Torneo Apertura 2026 de la Liga de Básquet de Saylla empezó con una gran asistencia de público en el Coliseo Municipal.\n\n' +
      'En Superior Varones compiten Halcones, Pumas, Cóndores y Vicuñas en una fase de todos contra todos. En Superior Mujeres, Halcones y Pumas disputan la serie.\n\n' +
      'Todas las estadísticas de los partidos se pueden seguir en esta plataforma: marcadores, tablas de posiciones y el rendimiento de cada jugador.',
    publishedAt: '2026-11-07T20:30:00-05:00',
  },
  {
    id: 'n2',
    slug: 'basket-peru-lanza-su-plataforma',
    leagueId: 'l1',
    title: 'Basket Perú lanza su nueva plataforma web',
    summary: 'Estadísticas, calendario, equipos y noticias de las ligas de básquet en un solo lugar.',
    body:
      'Basket Perú es la nueva plataforma para seguir las ligas de básquet del país: jugadores, entrenadores, árbitros, administradores de ligas y aficionados.\n\n' +
      'Las ligas pueden gestionar sus torneos, categorías y calendarios; y los aficionados pueden consultar los resultados, la tabla de posiciones y las estadísticas de cada jugador partido a partido.',
    publishedAt: '2026-10-25T09:00:00-05:00',
  },
]
