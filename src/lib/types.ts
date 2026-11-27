// Tipos alineados con el modelo de BD del MVP (liga-basket-mvp-bd.drawio).
// Las imágenes se guardan como "key" del objeto en S3, no como URL completa.

export type TourneyStatus = 'programado' | 'en_curso' | 'finalizado'
export type MatchStatus = 'programado' | 'en_vivo' | 'finalizado'

export interface League {
  id: string
  slug: string
  name: string
  description: string
  logoKey?: string
}

export interface Tourney {
  id: string
  slug: string
  leagueId: string
  name: string
  startDate: string // ISO yyyy-mm-dd
  endDate: string
  status: TourneyStatus
  logoKey?: string
}

export interface Category {
  id: string
  name: string // Superior, Sub-17...
}

export interface Gender {
  id: string
  name: string // Varones, Mujeres, Mixto
}

/** División de un torneo: categoría + género */
export interface TourneyCategory {
  id: string
  tourneyId: string
  categoryId: string
  genderId: string
}

export interface Team {
  id: string
  slug: string
  leagueId: string
  name: string
  shortName: string
  logoKey?: string
  foundedYear?: number
}

/** Plantel de un club en una categoría + género */
export interface TeamCategory {
  id: string
  teamId: string
  categoryId: string
  genderId: string
}

export interface Player {
  id: string
  slug: string
  firstName: string
  lastName: string
  position: 'Base' | 'Escolta' | 'Alero' | 'Ala-pívot' | 'Pívot'
  height?: number
  nationality: string
  photoKey?: string
  /** Plantel actual: en la BD sale de PlayerTeamHistory con endDate = null */
  teamCategoryId: string
  jerseyNumber: number
}

export interface Match {
  id: string
  tourneyCategoryId: string
  homeTeamCategoryId: string
  awayTeamCategoryId: string
  round: string
  scheduledAt: string // ISO con zona horaria
  venue: string
  status: MatchStatus
  homeScore: number | null
  awayScore: number | null
}

/** Resumen por jugador y partido (tabla PlayerMatchStats) */
export interface PlayerMatchStats {
  matchId: string
  playerId: string
  teamCategoryId: string
  minutes: number
  points: number
  rebounds: number
  assists: number
  steals: number
  blocks: number
  fouls: number
}

export interface News {
  id: string
  slug: string
  leagueId: string
  tourneyId?: string
  teamId?: string
  title: string
  summary: string
  /** Párrafos separados por una línea en blanco */
  body: string
  coverKey?: string
  publishedAt: string
}

// ---------- Modelos de vista (lo que devolvería la API ya "armado") ----------

export interface TeamRef {
  slug: string
  name: string
  shortName: string
  logoKey?: string
}

export interface MatchView extends Match {
  home: TeamRef
  away: TeamRef
  divisionLabel: string
  tourneyName: string
}

export interface StandingRow {
  position: number
  slug: string
  name: string
  logoKey?: string
  played: number
  won: number
  lost: number
  pointsFor: number
  pointsAgainst: number
  diff: number
  points: number
}

export interface PlayerGameStat {
  matchId: string
  label: string // "vs PUM"
  date: string
  minutes: number
  points: number
  rebounds: number
  assists: number
  steals: number
  blocks: number
}

export interface BoxScoreRow {
  slug: string
  name: string
  jerseyNumber: number
  minutes: number
  points: number
  rebounds: number
  assists: number
  steals: number
  blocks: number
  fouls: number
}
