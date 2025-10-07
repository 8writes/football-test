export const fixtures = [
  {
    id: 1,
    leagueId: "premier-league",
    league: "Premier League",
    home_team: "Chelsea",
    away_team: "Liverpool",
    date: "2025-10-12T17:30:00Z",
    stats: {
      goals_scored_home: 1.8,
      goals_scored_away: 1.6,
      goals_conceded_home: 1.0,
      goals_conceded_away: 1.1,
      total_corners_per_match: 10.2,
    },
    odds: {
      home_win: 2.05,
      draw: 3.4,
      away_win: 3.6,
    },
  },
  {
    id: 2,
    leagueId: "la-liga",
    league: "La Liga",
    home_team: "Real Sociedad",
    away_team: "Atletico Madrid",
    date: "2025-10-13T19:45:00Z",
    stats: {
      goals_scored_home: 1.3,
      goals_scored_away: 1.7,
      goals_conceded_home: 1.2,
      goals_conceded_away: 1.0,
      total_corners_per_match: 9.1,
    },
    odds: {
      home_win: 2.9,
      draw: 3.2,
      away_win: 2.4,
    },
  },
];
