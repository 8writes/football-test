"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FixtureCard from "@/components/fixtureCard";
import { fixtures } from "@/lib/fixtures";
import { toast } from "sonner";
import Link from "next/link";

export default function FixturesPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [predictions, setPredictions] = useState({});
  const [loadingFor, setLoadingFor] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(sessionStorage.getItem("user-test"));
    if (!savedUser) return router.push("/");
    setUser(savedUser);
  }, [router]);

  if (!user) return null;

  async function handlePredict(fixture) {
    setLoadingFor(fixture.id);
    toast.info(
      `Generating prediction for ${fixture.home_team} vs ${fixture.away_team}...`
    );
    try {
      const res = await fetch("/api/fixtures/generate-prediction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fixture }),
      });
      const data = await res.json();
      if (data.success) {
        setPredictions((p) => ({ ...p, [fixture.id]: data.prediction }));
        toast.success(
          `Prediction ready for ${fixture.home_team} vs ${fixture.away_team}`
        );
      } else {
        toast.error("Failed to generate prediction");
      }
    } catch (err) {
      toast.error("Server error: " + err.message);
    } finally {
      setLoadingFor(null);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-20 text-gray-800">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
          <h1 className="text-2xl font-bold">Hi {user.username}</h1>
          <div className="ml-auto">
            <Link
              href="/"
              className="bg-gray-100 px-4 py-1 rounded-sm hover:bg-gray-200"
            >
              Select Leagues
            </Link>
          </div>
        </div>

        <p className="text-base py-4">Fixtures for selected league</p>
        <div className="grid gap-4">
          {fixtures
            .filter((f) => user.leagues.includes(f.leagueId))
            .map((f) => (
              <div key={f.id}>
                <FixtureCard
                  fixture={f}
                  onPredict={handlePredict}
                  loading={loadingFor === f.id}
                />
                {predictions[f.id] && (
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-5">
                    <h3 className="font-medium text-gray-800 mb-1">
                      AI Prediction
                    </h3>
                    <pre className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-800 overflow-x-auto max-h-64">
                      <code className="whitespace-pre-wrap">
                        {JSON.stringify(predictions[f.id], null, 2)}
                      </code>
                    </pre>
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
