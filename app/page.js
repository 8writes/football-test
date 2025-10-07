"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const LEAGUES = [
  { id: "premier-league", name: "Premier League" },
  { id: "la-liga", name: "La Liga" },
];

export default function HomePage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [selectedLeagues, setSelectedLeagues] = useState([]);

  useEffect(() => {
    const savedUser = sessionStorage.getItem("user-test");
    //  if (savedUser) router.push("/fixtures");
    if (savedUser) {
      setUsername(JSON.parse(savedUser).username);
    }
  }, [router]);

  const toggleLeague = (leagueId) => {
    setSelectedLeagues((prev) =>
      prev.includes(leagueId)
        ? prev.filter((id) => id !== leagueId)
        : prev.length < 2
        ? [...prev, leagueId]
        : (toast.error("You can select up to 2 leagues only"), prev)
    );
  };

  const handleContinue = () => {
    if (!username.trim()) return toast.info("Enter a username");
    if (selectedLeagues.length === 0)
      return toast.info("Select at least one league");

    sessionStorage.setItem(
      "user-test",
      JSON.stringify({ username, leagues: selectedLeagues })
    );
    toast.success("Welcome!");
    router.push("/fixtures");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 px-4">
      <div className="bg-white shadow-md rounded-2xl px-5 py-8 w-full max-w-md">
        <h1 className="text-xl md:text-2xl font-bold text-center mb-6">
          Football Predictions App
        </h1>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border w-full text-gray-800 p-2 rounded-md mb-4"
        />

        <h2 className="font-semibold mb-2">Select up to 2 Leagues:</h2>
        <div className="grid grid-cols-2 gap-2 mb-4">
          {LEAGUES.map((league) => (
            <button
              key={league.id}
              onClick={() => toggleLeague(league.id)}
              className={`p-2 rounded-md border cursor-pointer text-sm ${
                selectedLeagues.includes(league.id)
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {league.name}
            </button>
          ))}
        </div>

        <button
          onClick={handleContinue}
          className="bg-green-600 text-white w-full py-2 cursor-pointer rounded-md"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
