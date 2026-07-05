"use client";

import { useState } from "react";
import IntroScreen from "@/components/IntroScreen";
import QuizFlow from "@/components/QuizFlow";
import ResultsScreen from "@/components/ResultsScreen";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Answers, computeMatches, MatchResult } from "@/lib/quiz";

type Stage = "intro" | "quiz" | "results";

export default function Home() {
  const [stage, setStage] = useState<Stage>("intro");
  const [results, setResults] = useState<MatchResult[]>([]);

  function handleComplete(answers: Answers) {
    setResults(computeMatches(answers));
    setStage("results");
  }

  function reset() {
    setStage("intro");
    setResults([]);
  }

  return (
    <>
      <SiteHeader onLogoClick={reset} />
      <main className="flex flex-1 flex-col">
        {stage === "intro" && <IntroScreen onStart={() => setStage("quiz")} />}
        {stage === "quiz" && (
          <QuizFlow onComplete={handleComplete} onExit={reset} />
        )}
        {stage === "results" && (
          <ResultsScreen results={results} onRestart={reset} />
        )}
      </main>
      <SiteFooter />
    </>
  );
}
