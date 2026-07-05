"use client";

import { useState } from "react";
import { questions, Answers } from "@/lib/quiz";
import ProgressBar from "./ProgressBar";

type Props = {
  onComplete: (answers: Answers) => void;
  onExit: () => void;
};

export default function QuizFlow({ onComplete, onExit }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const question = questions[step];
  const isLast = step === questions.length - 1;

  function selectOption(optionId: string) {
    const nextAnswers = { ...answers, [question.id]: optionId };
    setAnswers(nextAnswers);

    if (isLast) {
      onComplete(nextAnswers);
    } else {
      setStep((s) => s + 1);
    }
  }

  function goBack() {
    if (step === 0) {
      onExit();
    } else {
      setStep((s) => s - 1);
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center px-6 py-12">
      <div className="w-full max-w-2xl">
        <ProgressBar current={step + 1} total={questions.length} />

        <div key={question.id} className="mt-10 animate-[fadeIn_0.3s_ease-out]">
          <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
            {question.question}
          </h2>
          <p className="mt-2 text-text/60">{question.helper}</p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {question.options.map((option) => {
              const selected = answers[question.id] === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => selectOption(option.id)}
                  aria-pressed={selected}
                  className={`flex items-center gap-3 rounded-2xl border-2 px-5 py-4 text-left font-semibold transition-all duration-200 hover:border-primary hover:bg-primary/5 hover:-translate-y-0.5 focus-visible:outline-4 ${
                    selected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-orange-100 bg-surface text-text"
                  }`}
                >
                  <span className="text-2xl" aria-hidden="true">
                    {option.emoji}
                  </span>
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={goBack}
          className="mt-10 inline-flex items-center gap-1 text-sm font-semibold text-text/50 transition-colors hover:text-primary"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
