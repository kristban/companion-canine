export type Breed = {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  size: number; // 1 toy - 5 giant
  energy: number; // 1 low - 5 high
  grooming: number; // 1 low - 5 high
  trainability: number; // 1 hard - 5 easy
  goodWithKids: number; // 1 low - 5 high
  goodWithPets: number; // 1 low - 5 high
  apartmentFriendly: number; // 1 low - 5 high
  shedding: number; // 1 low - 5 high
  barking: number; // 1 quiet - 5 vocal
  independence: number; // 1 needs company - 5 fine alone
  experienceNeeded: number; // 1 beginner friendly - 5 experienced owners
};

export const breeds: Breed[] = [
  {
    id: "labrador-retriever",
    name: "Labrador Retriever",
    emoji: "🦮",
    tagline: "The friendly all-rounder",
    description:
      "Friendly, outgoing, and eager to please, Labs thrive in active families and adapt well to most homes with enough exercise.",
    size: 4, energy: 4, grooming: 2, trainability: 5, goodWithKids: 5,
    goodWithPets: 5, apartmentFriendly: 2, shedding: 4, barking: 2,
    independence: 2, experienceNeeded: 1,
  },
  {
    id: "golden-retriever",
    name: "Golden Retriever",
    emoji: "🐕",
    tagline: "Gentle and devoted",
    description:
      "Golden Retrievers are affectionate, patient, and great with children, making them a beloved family companion.",
    size: 4, energy: 4, grooming: 3, trainability: 5, goodWithKids: 5,
    goodWithPets: 5, apartmentFriendly: 2, shedding: 4, barking: 2,
    independence: 2, experienceNeeded: 1,
  },
  {
    id: "french-bulldog",
    name: "French Bulldog",
    emoji: "🐶",
    tagline: "Big charm, small package",
    description:
      "Compact, low-energy, and full of personality, Frenchies are ideal for apartment living and relaxed lifestyles.",
    size: 1, energy: 2, grooming: 1, trainability: 3, goodWithKids: 4,
    goodWithPets: 4, apartmentFriendly: 5, shedding: 2, barking: 1,
    independence: 2, experienceNeeded: 1,
  },
  {
    id: "german-shepherd",
    name: "German Shepherd",
    emoji: "🐕‍🦺",
    tagline: "Loyal and whip-smart",
    description:
      "Intelligent and protective, German Shepherds excel with active owners who enjoy training and giving them a job to do.",
    size: 5, energy: 5, grooming: 3, trainability: 5, goodWithKids: 4,
    goodWithPets: 3, apartmentFriendly: 1, shedding: 4, barking: 3,
    independence: 2, experienceNeeded: 3,
  },
  {
    id: "poodle-standard",
    name: "Standard Poodle",
    emoji: "🐩",
    tagline: "Elegant and clever",
    description:
      "Highly trainable and low-shedding, Standard Poodles are a great fit for allergy-conscious households that can meet their exercise needs.",
    size: 4, energy: 4, grooming: 5, trainability: 5, goodWithKids: 4,
    goodWithPets: 4, apartmentFriendly: 3, shedding: 1, barking: 2,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "poodle-miniature",
    name: "Miniature Poodle",
    emoji: "🐩",
    tagline: "Smart in a smaller size",
    description:
      "All the intelligence and low-shedding coat of the Standard Poodle in a size that suits smaller homes and apartments.",
    size: 2, energy: 3, grooming: 5, trainability: 5, goodWithKids: 4,
    goodWithPets: 4, apartmentFriendly: 4, shedding: 1, barking: 3,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "bulldog",
    name: "Bulldog",
    emoji: "🐾",
    tagline: "The laid-back couch companion",
    description:
      "Calm and affectionate, Bulldogs are content with short walks and lots of lounging, perfect for a relaxed household.",
    size: 3, energy: 1, grooming: 2, trainability: 2, goodWithKids: 4,
    goodWithPets: 3, apartmentFriendly: 5, shedding: 3, barking: 1,
    independence: 3, experienceNeeded: 1,
  },
  {
    id: "beagle",
    name: "Beagle",
    emoji: "🐕",
    tagline: "Curious and cheerful",
    description:
      "Merry and nose-driven, Beagles love company, playtime, and exploring — they do best with active families and secure yards.",
    size: 2, energy: 4, grooming: 2, trainability: 3, goodWithKids: 5,
    goodWithPets: 4, apartmentFriendly: 2, shedding: 3, barking: 4,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "dachshund",
    name: "Dachshund",
    emoji: "🌭",
    tagline: "Big personality, tiny legs",
    description:
      "Playful and bold, Dachshunds adapt well to apartments but bring plenty of spunky energy and a tendency to bark.",
    size: 1, energy: 3, grooming: 2, trainability: 3, goodWithKids: 3,
    goodWithPets: 3, apartmentFriendly: 4, shedding: 2, barking: 4,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "yorkshire-terrier",
    name: "Yorkshire Terrier",
    emoji: "🎀",
    tagline: "A tiny dog with a big heart",
    description:
      "Feisty and affectionate, Yorkies are a great lap companion for apartment dwellers who don't mind some grooming upkeep.",
    size: 1, energy: 3, grooming: 4, trainability: 3, goodWithKids: 2,
    goodWithPets: 2, apartmentFriendly: 5, shedding: 1, barking: 4,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "boxer",
    name: "Boxer",
    emoji: "🥊",
    tagline: "Playful and protective",
    description:
      "Energetic and loyal, Boxers are wonderful with kids and love an active family that can match their playful spirit.",
    size: 4, energy: 5, grooming: 1, trainability: 3, goodWithKids: 5,
    goodWithPets: 3, apartmentFriendly: 2, shedding: 2, barking: 2,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "siberian-husky",
    name: "Siberian Husky",
    emoji: "🐺",
    tagline: "Built to run",
    description:
      "Athletic and independent, Huskies need serious daily exercise and a secure space; they're vocal and prone to escaping.",
    size: 4, energy: 5, grooming: 3, trainability: 2, goodWithKids: 4,
    goodWithPets: 3, apartmentFriendly: 1, shedding: 5, barking: 3,
    independence: 4, experienceNeeded: 4,
  },
  {
    id: "great-dane",
    name: "Great Dane",
    emoji: "🐴",
    tagline: "A gentle giant",
    description:
      "Despite their size, Great Danes are calm, affectionate homebodies that do surprisingly well in houses with space to stretch out.",
    size: 5, energy: 2, grooming: 1, trainability: 4, goodWithKids: 5,
    goodWithPets: 4, apartmentFriendly: 1, shedding: 2, barking: 2,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "cavalier-king-charles-spaniel",
    name: "Cavalier King Charles Spaniel",
    emoji: "🐕",
    tagline: "Affectionate lap dog",
    description:
      "Sweet-natured and adaptable, Cavaliers love people, get along with everyone, and are happy in apartments or houses alike.",
    size: 2, energy: 3, grooming: 3, trainability: 4, goodWithKids: 5,
    goodWithPets: 5, apartmentFriendly: 5, shedding: 3, barking: 2,
    independence: 1, experienceNeeded: 1,
  },
  {
    id: "chihuahua",
    name: "Chihuahua",
    emoji: "🐕",
    tagline: "Tiny but mighty",
    description:
      "Bold and loyal to their people, Chihuahuas are ideal for small spaces but can be vocal and wary of strangers.",
    size: 1, energy: 2, grooming: 1, trainability: 3, goodWithKids: 2,
    goodWithPets: 2, apartmentFriendly: 5, shedding: 2, barking: 4,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "border-collie",
    name: "Border Collie",
    emoji: "🐑",
    tagline: "The brainiac athlete",
    description:
      "Whip-smart and endlessly energetic, Border Collies excel with experienced, active owners who can provide mental and physical challenges.",
    size: 3, energy: 5, grooming: 3, trainability: 5, goodWithKids: 4,
    goodWithPets: 3, apartmentFriendly: 1, shedding: 3, barking: 3,
    independence: 2, experienceNeeded: 4,
  },
  {
    id: "shih-tzu",
    name: "Shih Tzu",
    emoji: "🐕",
    tagline: "Affectionate and easygoing",
    description:
      "Friendly and low-energy, Shih Tzus make wonderful companions for apartment living and first-time owners.",
    size: 1, energy: 2, grooming: 4, trainability: 3, goodWithKids: 4,
    goodWithPets: 4, apartmentFriendly: 5, shedding: 2, barking: 2,
    independence: 2, experienceNeeded: 1,
  },
  {
    id: "pug",
    name: "Pug",
    emoji: "😊",
    tagline: "Charming and comical",
    description:
      "Sociable and low-exercise, Pugs are happy homebodies that thrive on companionship rather than long runs.",
    size: 1, energy: 2, grooming: 2, trainability: 3, goodWithKids: 5,
    goodWithPets: 4, apartmentFriendly: 5, shedding: 3, barking: 1,
    independence: 1, experienceNeeded: 1,
  },
  {
    id: "australian-shepherd",
    name: "Australian Shepherd",
    emoji: "🐕‍🦺",
    tagline: "A tireless working partner",
    description:
      "Smart and driven, Aussies need a job and plenty of exercise — a perfect match for active, experienced owners.",
    size: 3, energy: 5, grooming: 3, trainability: 5, goodWithKids: 4,
    goodWithPets: 3, apartmentFriendly: 1, shedding: 4, barking: 3,
    independence: 2, experienceNeeded: 3,
  },
  {
    id: "boston-terrier",
    name: "Boston Terrier",
    emoji: "🎩",
    tagline: "The friendly gentleman",
    description:
      "Easygoing and sociable, Boston Terriers adapt well to apartment life and get along with nearly everyone.",
    size: 1, energy: 3, grooming: 1, trainability: 4, goodWithKids: 4,
    goodWithPets: 4, apartmentFriendly: 5, shedding: 2, barking: 2,
    independence: 2, experienceNeeded: 1,
  },
  {
    id: "corgi",
    name: "Pembroke Welsh Corgi",
    emoji: "🦴",
    tagline: "Big dog energy, short legs",
    description:
      "Playful, smart, and surprisingly athletic, Corgis are great family dogs but can be barkers and shed heavily.",
    size: 2, energy: 4, grooming: 3, trainability: 4, goodWithKids: 4,
    goodWithPets: 3, apartmentFriendly: 3, shedding: 5, barking: 4,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "maltese",
    name: "Maltese",
    emoji: "🤍",
    tagline: "A gentle little shadow",
    description:
      "Affectionate and low-shedding, Maltese dogs love to be close to their people and adapt well to small spaces.",
    size: 1, energy: 2, grooming: 4, trainability: 3, goodWithKids: 3,
    goodWithPets: 3, apartmentFriendly: 5, shedding: 1, barking: 3,
    independence: 1, experienceNeeded: 1,
  },
  {
    id: "vizsla",
    name: "Vizsla",
    emoji: "🏃",
    tagline: "Velcro dog with endless energy",
    description:
      "Affectionate and high-energy, Vizslas bond closely with their owners and need lots of exercise and companionship.",
    size: 3, energy: 5, grooming: 1, trainability: 4, goodWithKids: 4,
    goodWithPets: 3, apartmentFriendly: 1, shedding: 2, barking: 2,
    independence: 1, experienceNeeded: 3,
  },
  {
    id: "bernese-mountain-dog",
    name: "Bernese Mountain Dog",
    emoji: "⛰️",
    tagline: "A calm, devoted giant",
    description:
      "Gentle and family-oriented, Berners do best in homes with space and cooler climates, and enjoy moderate exercise.",
    size: 5, energy: 3, grooming: 4, trainability: 4, goodWithKids: 5,
    goodWithPets: 4, apartmentFriendly: 1, shedding: 4, barking: 2,
    independence: 2, experienceNeeded: 2,
  },
  {
    id: "greyhound",
    name: "Greyhound",
    emoji: "💨",
    tagline: "Sprinter, not a marathoner",
    description:
      "Surprisingly low-energy indoors, Greyhounds love a good sprint followed by long naps on the couch.",
    size: 4, energy: 2, grooming: 1, trainability: 3, goodWithKids: 3,
    goodWithPets: 2, apartmentFriendly: 3, shedding: 2, barking: 1,
    independence: 3, experienceNeeded: 2,
  },
  {
    id: "basset-hound",
    name: "Basset Hound",
    emoji: "👂",
    tagline: "Laid-back and lovable",
    description:
      "Easygoing and affectionate, Basset Hounds are content with modest exercise but can be stubborn and prone to howling.",
    size: 3, energy: 2, grooming: 2, trainability: 2, goodWithKids: 4,
    goodWithPets: 4, apartmentFriendly: 3, shedding: 3, barking: 3,
    independence: 2, experienceNeeded: 2,
  },
];
