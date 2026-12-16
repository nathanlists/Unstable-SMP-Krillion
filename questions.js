/*
  CUSTOMIZE YOUR GAME HERE
  ------------------------
  Add, remove, or edit question objects in the QUESTIONS array.

  Each question has:
    question: The question shown to players.
    answers: A list of accepted answers and their point values.

  Rarity scoring is manual: give common answers fewer points and unusual
  answers more points. Players can type freely; answers are matched without
  regard to capitalization or extra spaces.

  Example:
    {
      question: "Name a planet in our solar system.",
      answers: [
        { text: "Earth", points: 2 },
        { text: "Mars", points: 4 },
        { text: "Neptune", points: 8 }
      ]
    }

  If an answer is not in the list, it scores 0. Add accepted spellings as
  separate entries if you want to allow them.
*/
const QUESTIONS = [
  {
    question: "Name a member of the Bounty Assassin Team (B.A.T.).",
    answers: [
      { text: "Leow0ok", points: 2 },
      { text: "JumperWho", points: 3 },
      { text: "Derapchu", points: 4 },
      { text: "Woogie", points: 7 },
      { text: "Nufuli", points: 8 }
    ]
  },
  {
    question: "Name a member of the Zam Empire.",
    answers: [
      { text: "PrinceZam", points: 2 },
      { text: "Pangi", points: 3 },
      { text: "ClownPierce", points: 5 },
      { text: "FerreMC", points: 10 }
    ]
  },
  {
    question: "Name a member of the Invisible Mafia.",
    answers: [
      { text: "Ashswagg", points: 2 },
      { text: "ClownPierce", points: 2 },
      { text: "FerreMC", points: 2 },
      { text: "FlameFrags", points: 3 },
      { text: "MinuteTech", points: 4 },
      { text: "Wifies", points: 5 },
      { text: "Hannahxxrose", points: 6 },
      { text: "Im_a_squid_kid", points: 6 },
      { text: "Quackenstein123", points: 7 },
      { text: "Marlowww", points: 7 },
      { text: "VEN0M", points: 8 },
      { text: "Iqcniq", points: 9 },
      { text: "FwendlyS", points: 10 }
    ]
  },
  {
  question: "Name a character connected or allied to the four main protagonists.",
  answers: [
    // Main protagonists
    { text: "ParrotX2", points: 2 },
    { text: "SpokeIsHere", points: 2 },
    { text: "Spoke", points: 2 },
    { text: "Wemmbu", points: 2 },
    { text: "FlameFrags", points: 2 },

    // Close friends and allies
    { text: "Eggchan", points: 2 },
    { text: "Mapicc", points: 2 },
    { text: "JamatoP", points: 3 },
    { text: "Wifies", points: 2 },
    { text: "TheoBaldTheBird", points: 3 },
    { text: "Lomedy", points: 3 },
    { text: "Jaden_MAN", points: 3 },
    { text: "ManePear", points: 4 },
    { text: "Reinadrop", points: 5 },
    { text: "Zoe444", points: 6 },
    { text: "NotSkrilley", points: 5 },
    { text: "Spongs", points: 4 },

    // Other supporting characters
    { text: "Shoebilly_", points: 5 },
    { text: "Saparata", points: 5 },
    { text: "Fymada", points: 6 },
    { text: "Horace_Altman", points: 7 },
    { text: "DanchoGold", points: 6 },
    { text: "Found2", points: 6 },
    { text: "Yungyx", points: 7 },
    { text: "Flowtives", points: 7 },
    { text: "LordSirWessley", points: 8 },
    { text: "Willsion", points: 8 },
    { text: "4CVIT", points: 9 },
    { text: "Antaggg", points: 9 },
    { text: "ralamus", points: 10 }
  ]
},
  {
    question: "Name a kingdom or civilization in Unstable SMP.",
    answers: [
      { text: "Spawn Kingdom", points: 2 },
      { text: "Spawn", points: 2 },
      { text: "Nether Kingdom", points: 2 },
      { text: "Nether", points: 2 },
      { text: "End Civilization", points: 3 },
      { text: "End", points: 3 },
      { text: "Zam Empire", points: 3 },
      { text: "Zam", points: 3 },
      { text: "Void Civilization", points: 4 },
      { text: "Void", points: 4 },
      { text: "Farlands Civilization", points: 5 },
      { text: "Farlands", points: 5 },
      { text: "Sleepy Nation", points: 6 },
      { text: "Square City", points: 7 },
      { text: "Mist Civilisation", points: 10 },
      { text: "Mist", points: 10 },
      { text: "Kingdom of the Caves", points: 8 },
      { text: "Caves", points: 8 }
    ]
  },
  {
    question: "Name a member of the Invisible Mafia's Diamond rank.",
    answers: [
      { text: "FlameFrags", points: 2 },
      { text: "MinuteTech", points: 3 },
      { text: "Quackenstein123", points: 4 },
      { text: "VEN0M", points: 5 },
      { text: "Iqcniq", points: 7 },
      { text: "Crystzx", points: 8 },
      { text: "cocomelon2", points: 10 },
      { text: "Marlowww", points: 5 },
    ]
  },
  {
    question: "Name someone who has led a kingdom or major faction.",
    answers: [
      { text: "Ashswagg", points: 2 },
      { text: "ClownPierce", points: 2 },
      { text: "PrinceZam", points: 3 },
      { text: "ParrotX2", points: 3 },
      { text: "Saparata", points: 5 },
      { text: "Jaden MAN", points: 6 },
      { text: "Arachn1d", points: 8 },
      { text: "Mistrul", points: 10 },
      { text: "LettuceK", points: 5 },
      { text: "SpokeIsHere", points: 5 },
      { text: "Spoke", points: 5 },
    ]
  },
  {
    question: "Name a member of the Nether Kingdom.",
    answers: [
      { text: "ClownPierce", points: 2 },
      { text: "FerreMC", points: 3 },
      { text: "TorrinTheTitan", points: 3 },
      { text: "ShoeBilly", points: 3 },
      { text: "SnowLicker", points: 5 },
      { text: "EmberRat", points: 5 },
      { text: "Grymworks", points: 10 },
    ]
  },
  {
    question: "Name a member of the LAW.",
    answers: [
      { text: "SargeLAW", points: 2 },
      { text: "LettuceK", points: 4 },
      { text: "CircusMaximus", points: 7 },
      { text: "Deputy_Ace", points: 8 },
      { text: "Morr0w_", points: 3 },
      { text: "CorporalPaul", points: 10 },
      { text: "FlameFrags", points: 4 },
      { text: "NotSkrilley", points: 8 },
    ]
  },
  {
    question: "Name a member of the Invisible Mafia's leadership.",
    answers: [
      { text: "Ashswagg", points: 2 },
      { text: "FerreMC", points: 2 },
      { text: "ClownPierce", points: 2 },
      { text: "FlameFrags", points: 2 },
      { text: "MinuteTech", points: 3 },
      { text: "Quackenstein123", points: 4 },
      { text: "VEN0M", points: 5 },
      { text: "Iqcniq", points: 7 },
      { text: "Crystzx", points: 8 },
      { text: "cocomelon2", points: 8 },
      { text: "Wifies", points: 8 },
      { text: "Wato", points: 10 }
    ]
  },
  {
    question: "Name someone associated with the Pirate Arc.",
    answers: [
      { text: "Jaden MAN", points: 3 },
      { text: "ParrotX2", points: 3 },
      { text: "Wemmbu", points: 4 },
      { text: "SpokeIsHere", points: 5 },
      { text: "FlameFrags", points: 6 }
    ]
  },
  {
    question: "Name a Unstable SMP player associated with District 13.",
    answers: [
      { text: "Wemmbu", points: 2 },
      { text: "ParrotX2", points: 3 },
      { text: "PrinceZam", points: 4 },
      { text: "R4trick", points: 6 },
      { text: "Finiahn", points: 7 }
    ]
  },
  {
    question: "Name an Invisible Mafia armor trim rank.",
    answers: [
      { text: "Copper", points: 2 },
      { text: "Iron", points: 3 },
      { text: "Gold", points: 3 },
      { text: "Diamond", points: 4 },
      { text: "Netherite", points: 5 },
      { text: "Redstone", points: 7 },
      { text: "Quartz", points: 10 }
    ]
  },
  {
    question: "Name a major Unstable SMP arc.",
    answers: [
      { text: "Invisible Mafia Arc", points: 2 },
      { text: "Director Arc", points: 3 },
      { text: "Pirate Arc", points: 4 },
      { text: "Election Arc", points: 4 },
      { text: "Purgatory Arc", points: 5 },
      { text: "Kings Arc", points: 5 },
      { text: "Civil War Arc", points: 6 },
      { text: "Fake Identity Arc", points: 7 },
      { text: "Dimensional War Arc", points: 8 },
      { text: "Treasure Arc", points: 10 }
    ]
  },
  {
    question: "Name a member of the Invisible Mafia who infiltrated/got indoctrinated.",
    answers: [
      { text: "SpokeIsHere", points: 3 },
      { text: "Spoke", points: 3 },
      { text: "Mapicc", points: 4 },
      { text: "PlanetLord", points: 6 },
      { text: "Leow0ok", points: 7 },
      { text: "Eggchan", points: 7 },
    ]
  },
  {
    question: "Name a dimension featured in Unstable SMP.",
    answers: [
      { text: "Overworld", points: 2 },
      { text: "Nether", points: 2 },
      { text: "End", points: 3 },
      { text: "Underworld", points: 5 },
      { text: "Sift", points: 10 },
    ]
  },
  {
    question: "Name a Unstable SMP player known for being exceptionally skilled at PvP.",
    answers: [
      { text: "ClownPierce", points: 2 },
      { text: "Wemmbu", points: 2 },
      { text: "ItzRealMe", points: 3 },
      { text: "FlameFrags", points: 3 },
      { text: "Marlowww", points: 5 },
      { text: "Swight", points: 7 },
      { text: "ManePear", points: 8 },
      { text: "Arachn1d", points: 10 }
    ]
  },
  {
    question: "Name a civilization that was targeted by the Invisible Mafia.",
    answers: [
      { text: "Void Civilization", points: 3 },
      { text: "Void", points: 3 },
      { text: "Sleepy Nation", points: 4 },
      { text: "Square City", points: 5 },
      { text: "Farlands Civilization", points: 6 },
      { text: "Farlands", points: 6 },
      { text: "Skyblock Civilization", points: 7 },
      { text: "Farmers District", points: 8 }
    ]
  },
  {
    question: "Name a player associated with the End Civilization.",
    answers: [
      { text: "SpokeIsHere", points: 2 },
      { text: "Spoke", points: 3 },
      { text: "Wemmbu", points: 3 },
      { text: "ParrotX2", points: 3 },
      { text: "Wifies", points: 5 },
      { text: "deanthebean9", points: 5 },
      { text: "dean", points: 5 },
      { text: "LettuceK", points: 8 },
      { text: "Horace", points: 10 },
    ]
  }
];
