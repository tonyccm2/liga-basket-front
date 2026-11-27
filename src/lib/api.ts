// Capa de datos. Hoy lee los datos de ejemplo; cuando exista el backend,
// cada función se cambia por un fetch a `${process.env.NEXT_PUBLIC_API_URL}/...`
// y las páginas siguen igual. Ejemplo:
//
//   export async function getTeams() {
//     const res = await fetch(`${API_URL}/teams`)
//     if (!res.ok) throw new Error('No se pudo cargar equipos')
//     return (await res.json()) as TeamRow[]
//   }
import * as db from './mock-data'
import type {
  BoxScoreRow,
  League,
  MatchView,
  News,
  Player,
  PlayerGameStat,
  StandingRow,
  Team,
  TeamRef,
} from './types'

// ---------- helpers internos ----------

const byId = <T extends { id: string }>(list: T[], id: string) => list.find((x) => x.id === id)

function teamOfSquad(teamCategoryId: string): Team {
  const squad = byId(db.teamCategories, teamCategoryId)!
  return byId(db.teams, squad.teamId)!
}

function teamRef(teamCategoryId: string): TeamRef {
  const t = teamOfSquad(teamCategoryId)
  return { slug: t.slug, name: t.name, shortName: t.shortName, logoKey: t.logoKey }
}

function divisionLabel(categoryId: string, genderId: string) {
  return `${byId(db.categories, categoryId)!.name} ${byId(db.genders, genderId)!.name}`
}

function toMatchView(m: (typeof db.matches)[number]): MatchView {
  const tc = byId(db.tourneyCategories, m.tourneyCategoryId)!
  return {
    ...m,
    home: teamRef(m.homeTeamCategoryId),
    away: teamRef(m.awayTeamCategoryId),
    divisionLabel: divisionLabel(tc.categoryId, tc.genderId),
    tourneyName: byId(db.tourneys, tc.tourneyId)!.name,
  }
}

const sortByDate = (a: MatchView, b: MatchView) => a.scheduledAt.localeCompare(b.scheduledAt)

export const fullName = (pl: Pick<Player, 'firstName' | 'lastName'>) => `${pl.firstName} ${pl.lastName}`

/** Tabla de posiciones estilo FIBA: 2 puntos por victoria, 1 por derrota */
function computeStandings(tourneyCategoryId: string): StandingRow[] {
  const squads = db.teamCategories.filter((tc) =>
    db.matches.some(
      (m) =>
        m.tourneyCategoryId === tourneyCategoryId &&
        (m.homeTeamCategoryId === tc.id || m.awayTeamCategoryId === tc.id),
    ),
  )
  const rows = squads.map((sq) => {
    const team = teamOfSquad(sq.id)
    const played = db.matches.filter(
      (m) =>
        m.tourneyCategoryId === tourneyCategoryId &&
        m.status === 'finalizado' &&
        (m.homeTeamCategoryId === sq.id || m.awayTeamCategoryId === sq.id),
    )
    let won = 0
    let pointsFor = 0
    let pointsAgainst = 0
    for (const m of played) {
      const isHome = m.homeTeamCategoryId === sq.id
      const own = (isHome ? m.homeScore : m.awayScore) ?? 0
      const rival = (isHome ? m.awayScore : m.homeScore) ?? 0
      pointsFor += own
      pointsAgainst += rival
      if (own > rival) won++
    }
    const lost = played.length - won
    return {
      position: 0,
      slug: team.slug,
      name: team.name,
      logoKey: team.logoKey,
      played: played.length,
      won,
      lost,
      pointsFor,
      pointsAgainst,
      diff: pointsFor - pointsAgainst,
      points: won * 2 + lost,
    }
  })
  return rows
    .sort((a, b) => b.points - a.points || b.diff - a.diff)
    .map((r, i) => ({ ...r, position: i + 1 }))
}

// ---------- Ligas ----------

export async function getLeagues() {
  return db.leagues.map((l) => ({
    ...l,
    teams: db.teams.filter((t) => t.leagueId === l.id).length,
    tourneys: db.tourneys.filter((t) => t.leagueId === l.id).length,
  }))
}

export async function getLeague(slug: string) {
  const league = db.leagues.find((l) => l.slug === slug)
  if (!league) return null
  return {
    league,
    tourneys: db.tourneys.filter((t) => t.leagueId === league.id),
    teams: db.teams.filter((t) => t.leagueId === league.id),
  }
}

// ---------- Torneos ----------

export async function getTourneys() {
  return db.tourneys.map((t) => ({ ...t, leagueName: byId(db.leagues, t.leagueId)!.name }))
}

export async function getTourney(slug: string) {
  const tourney = db.tourneys.find((t) => t.slug === slug)
  if (!tourney) return null
  const divisions = db.tourneyCategories
    .filter((tc) => tc.tourneyId === tourney.id)
    .map((tc) => {
      const matches = db.matches
        .filter((m) => m.tourneyCategoryId === tc.id)
        .map(toMatchView)
        .sort(sortByDate)
      return {
        id: tc.id,
        label: divisionLabel(tc.categoryId, tc.genderId),
        upcoming: matches.filter((m) => m.status !== 'finalizado'),
        results: matches.filter((m) => m.status === 'finalizado').reverse(),
        standings: computeStandings(tc.id),
      }
    })
  return { tourney, league: byId(db.leagues, tourney.leagueId) as League, divisions }
}

// ---------- Equipos ----------

export async function getTeams() {
  return db.teams.map((t) => ({ ...t, leagueName: byId(db.leagues, t.leagueId)!.name }))
}

export async function getTeam(slug: string) {
  const team = db.teams.find((t) => t.slug === slug)
  if (!team) return null
  const squadsRaw = db.teamCategories.filter((tc) => tc.teamId === team.id)
  const squadIds = new Set(squadsRaw.map((s) => s.id))
  const squads = squadsRaw.map((sq) => ({
    id: sq.id,
    label: divisionLabel(sq.categoryId, sq.genderId),
    players: db.players
      .filter((pl) => pl.teamCategoryId === sq.id)
      .sort((a, b) => a.jerseyNumber - b.jerseyNumber),
  }))
  const teamMatches = db.matches
    .filter((m) => squadIds.has(m.homeTeamCategoryId) || squadIds.has(m.awayTeamCategoryId))
    .map(toMatchView)
    .sort(sortByDate)
  return {
    team,
    league: byId(db.leagues, team.leagueId) as League,
    squads,
    upcoming: teamMatches.filter((m) => m.status !== 'finalizado'),
    results: teamMatches.filter((m) => m.status === 'finalizado').reverse(),
  }
}

// ---------- Jugadores ----------

export async function getPlayers() {
  return db.players.map((pl) => {
    const team = teamOfSquad(pl.teamCategoryId)
    const sq = byId(db.teamCategories, pl.teamCategoryId)!
    return {
      slug: pl.slug,
      name: fullName(pl),
      photoKey: pl.photoKey,
      team: team.name,
      division: divisionLabel(sq.categoryId, sq.genderId),
      number: pl.jerseyNumber,
      position: pl.position,
    }
  })
}

export async function getPlayer(slug: string) {
  const player = db.players.find((pl) => pl.slug === slug)
  if (!player) return null
  const team = teamOfSquad(player.teamCategoryId)
  const sq = byId(db.teamCategories, player.teamCategoryId)!
  const stats: PlayerGameStat[] = db.playerMatchStats
    .filter((s) => s.playerId === player.id)
    .map((s) => {
      const m = byId(db.matches, s.matchId)!
      const rivalSquad = m.homeTeamCategoryId === s.teamCategoryId ? m.awayTeamCategoryId : m.homeTeamCategoryId
      return {
        matchId: s.matchId,
        label: `vs ${teamOfSquad(rivalSquad).shortName}`,
        date: m.scheduledAt,
        minutes: s.minutes,
        points: s.points,
        rebounds: s.rebounds,
        assists: s.assists,
        steals: s.steals,
        blocks: s.blocks,
      }
    })
    .sort((a, b) => a.date.localeCompare(b.date))
  return { player, team, division: divisionLabel(sq.categoryId, sq.genderId), stats }
}

// ---------- Partidos ----------

export async function getMatches() {
  return db.matches.map(toMatchView).sort(sortByDate)
}

export async function getMatch(id: string) {
  const m = byId(db.matches, id)
  if (!m) return null
  const box = (teamCategoryId: string): BoxScoreRow[] =>
    db.playerMatchStats
      .filter((s) => s.matchId === id && s.teamCategoryId === teamCategoryId)
      .map((s) => {
        const pl = byId(db.players, s.playerId)!
        return {
          slug: pl.slug,
          name: fullName(pl),
          jerseyNumber: pl.jerseyNumber,
          minutes: s.minutes,
          points: s.points,
          rebounds: s.rebounds,
          assists: s.assists,
          steals: s.steals,
          blocks: s.blocks,
          fouls: s.fouls,
        }
      })
      .sort((a, b) => b.points - a.points)
  return { match: toMatchView(m), homeBox: box(m.homeTeamCategoryId), awayBox: box(m.awayTeamCategoryId) }
}

// ---------- Noticias ----------

export async function getNewsList(): Promise<News[]> {
  return [...db.news].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export async function getNews(slug: string) {
  return db.news.find((n) => n.slug === slug) ?? null
}
