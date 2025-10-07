"use client";
import React from "react";

export default function FixtureCard({ fixture, onPredict, loading }) {
  const date = new Date(fixture.date).toLocaleString();
  return (
    <div className="bg-white p-4 rounded-2xl text-gray-800 drop-shadow-sm border border-gray-200 flex justify-between flex-wrap gap-4 items-center mb-3">
      <div>
        <h2 className="font-semibold text-lg">
          {fixture.home_team} vs {fixture.away_team}
        </h2>
        <p className="text-sm">
          {fixture.league} — {date}
        </p>
        <p className="text-xs text-gray-700 mt-1">
          Avg Goals: {fixture.stats.goals_scored_home} /{" "}
          {fixture.stats.goals_scored_away} | Corners:{" "}
          {fixture.stats.total_corners_per_match}
        </p>
      </div>
      <button
        onClick={() => onPredict(fixture)}
        disabled={loading}
        className={`px-4 py-2 rounded-sm ml-auto cursor-pointer disabled:animate-pulse text-white text-sm font-medium ${
          loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {loading ? "Generating..." : "Predict"}
      </button>
    </div>
  );
}
