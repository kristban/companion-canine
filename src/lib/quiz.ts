import { Breed, breeds } from "./breeds";

type Attribute = keyof Omit<
  Breed,
  "id" | "name" | "emoji" | "tagline" | "description"
>;

export type QuizOption = {
  id: string;
  label: string;
  emoji: string;
  /** Target value (1-5) this option implies for each affected attribute. */
  effects: Partial<Record<Attribute, number>>;
};

export type QuizQuestion = {
  id: string;
  question: string;
  helper: string;
  options: QuizOption[];
  /** How strongly this question's answer should influence the match. */
  weight: Partial<Record<Attribute, number>>;
};

export const questions: QuizQuestion[] = [
  {
    id: "home",
    question: "What's your living situation?",
    helper: "This helps us gauge how much space your future pup will have.",
    weight: { apartmentFriendly: 2, size: 1 },
    options: [
      { id: "apartment", label: "Apartment or condo", emoji: "🏢", effects: { apartmentFriendly: 5, size: 1 } },
      { id: "house-small-yard", label: "House with a small yard", emoji: "🏡", effects: { apartmentFriendly: 3, size: 3 } },
      { id: "house-large-yard", label: "House with a large yard", emoji: "🌳", effects: { apartmentFriendly: 1, size: 5 } },
    ],
  },
  {
    id: "activity",
    question: "How active is your day-to-day life?",
    helper: "Be honest — this is the biggest factor in a happy match.",
    weight: { energy: 3 },
    options: [
      { id: "low", label: "Pretty relaxed, I like calm evenings", emoji: "🛋️", effects: { energy: 1 } },
      { id: "moderate", label: "Regular walks and weekend activity", emoji: "🚶", effects: { energy: 3 } },
      { id: "high", label: "Very active, I run or hike often", emoji: "🏃", effects: { energy: 5 } },
    ],
  },
  {
    id: "experience",
    question: "How much experience do you have with dogs?",
    helper: "Some breeds are more forgiving for first-time owners.",
    weight: { experienceNeeded: 2, trainability: 1 },
    options: [
      { id: "first-time", label: "First-time dog owner", emoji: "🌱", effects: { experienceNeeded: 1, trainability: 5 } },
      { id: "some", label: "I've had dogs before", emoji: "🎓", effects: { experienceNeeded: 3, trainability: 3 } },
      { id: "experienced", label: "Very experienced with training", emoji: "🏆", effects: { experienceNeeded: 5, trainability: 2 } },
    ],
  },
  {
    id: "kids",
    question: "Are there kids in your household?",
    helper: "We'll prioritize breeds known for being gentle with children.",
    weight: { goodWithKids: 3 },
    options: [
      { id: "yes-young", label: "Yes, young children", emoji: "🧒", effects: { goodWithKids: 5 } },
      { id: "yes-older", label: "Yes, older kids or teens", emoji: "🧑", effects: { goodWithKids: 4 } },
      { id: "no-kids", label: "No kids at home", emoji: "🙅", effects: { goodWithKids: 1 } },
    ],
  },
  {
    id: "other-pets",
    question: "Do you have other pets at home?",
    helper: "We'll favor breeds that tend to get along well with others.",
    weight: { goodWithPets: 2 },
    options: [
      { id: "yes", label: "Yes, other dogs or cats", emoji: "🐈", effects: { goodWithPets: 5 } },
      { id: "no", label: "No other pets", emoji: "🚫", effects: { goodWithPets: 1 } },
    ],
  },
  {
    id: "alone-time",
    question: "How much time will your dog spend home alone?",
    helper: "Some breeds handle solitude better than others.",
    weight: { independence: 2 },
    options: [
      { id: "rarely", label: "Rarely — someone's usually home", emoji: "🏠", effects: { independence: 1 } },
      { id: "sometimes", label: "A few hours most days", emoji: "⏰", effects: { independence: 3 } },
      { id: "often", label: "Often — long workdays away", emoji: "💼", effects: { independence: 5 } },
    ],
  },
  {
    id: "grooming",
    question: "How much grooming are you up for?",
    helper: "Think brushing, trims, and coat maintenance.",
    weight: { grooming: 2, shedding: 2 },
    options: [
      { id: "low", label: "As little as possible", emoji: "✂️", effects: { grooming: 1, shedding: 1 } },
      { id: "some", label: "Regular brushing is fine", emoji: "🧴", effects: { grooming: 3, shedding: 3 } },
      { id: "high", label: "I don't mind a grooming routine", emoji: "💇", effects: { grooming: 5, shedding: 5 } },
    ],
  },
  {
    id: "noise",
    question: "How do you feel about a vocal dog?",
    helper: "Barking and howling tendencies vary a lot by breed.",
    weight: { barking: 2 },
    options: [
      { id: "quiet", label: "I prefer a quiet companion", emoji: "🤫", effects: { barking: 1 } },
      { id: "some-noise", label: "A little barking is fine", emoji: "🔉", effects: { barking: 3 } },
      { id: "dont-mind", label: "Doesn't bother me at all", emoji: "📢", effects: { barking: 5 } },
    ],
  },
  {
    id: "size",
    question: "Do you have a size preference?",
    helper: "We'll weigh this alongside your other answers.",
    weight: { size: 2 },
    options: [
      { id: "small", label: "Small", emoji: "🐁", effects: { size: 1 } },
      { id: "medium", label: "Medium", emoji: "🐕", effects: { size: 3 } },
      { id: "large", label: "Large", emoji: "🐕‍🦺", effects: { size: 5 } },
      { id: "no-preference", label: "No preference", emoji: "🤷", effects: {} },
    ],
  },
];

export type Answers = Record<string, string>;

export type MatchResult = {
  breed: Breed;
  score: number;
};

export function computeMatches(answers: Answers): MatchResult[] {
  const targets: Partial<Record<Attribute, { sum: number; weight: number }>> = {};

  for (const q of questions) {
    const chosen = q.options.find((o) => o.id === answers[q.id]);
    if (!chosen) continue;
    for (const [attr, value] of Object.entries(chosen.effects) as [Attribute, number][]) {
      const weight = q.weight[attr] ?? 1;
      const entry = targets[attr] ?? { sum: 0, weight: 0 };
      entry.sum += value * weight;
      entry.weight += weight;
      targets[attr] = entry;
    }
  }

  const results: MatchResult[] = breeds.map((breed) => {
    let totalDiff = 0;
    let totalWeight = 0;

    for (const [attr, entry] of Object.entries(targets) as [Attribute, { sum: number; weight: number }][]) {
      const target = entry.sum / entry.weight;
      const diff = Math.abs(breed[attr] - target);
      totalDiff += diff * entry.weight;
      totalWeight += 4 * entry.weight; // max possible diff is 4 (1 to 5)
    }

    const score = totalWeight === 0 ? 100 : Math.round((1 - totalDiff / totalWeight) * 100);
    return { breed, score: Math.max(0, Math.min(100, score)) };
  });

  return results.sort((a, b) => b.score - a.score);
}
