export const GENRES = ["All", "Flash Fiction", "Poetry", "Horror", "Romance", "Sci-Fi", "Slice of Life"];

export const STORIES = [
  { id: 1, title: "3 AM", genre: "Slice of Life", author: "Mara O.", authorId: "mara", isAI: false, liked: false, saved: false, text: "She texts me at 3am again.\n\nNot a question. Not an emergency.\n\nJust: \"do you think snails know they're slow?\"\n\nI put my phone down.\nI pick it up.\n\n\"I think they just call it living.\"\n\nShe sends a snail emoji.\nI fall asleep smiling." },
  { id: 2, title: "Gravity", genre: "Sci-Fi", author: "Teo K.", authorId: "teo", isAI: false, liked: false, saved: false, text: "When they turned off Earth's gravity for exactly one second,\neveryone floated.\n\nThe scientists called it a calibration error.\n\nBut the woman on the bridge—\nwho had gone there to fall—\n\nshe floated too.\n\nAnd in that one second,\nshe changed her mind." },
  { id: 3, title: "Inheritance", genre: "Flash Fiction", author: "Jin R.", authorId: "jin", isAI: false, liked: false, saved: false, text: "My grandmother left me her hands.\n\nNot literally—though I sometimes wish.\n\nShe left me the way I hold a pen,\nthe way I knead bread without a recipe,\nthe way I touch a stranger's shoulder\nwhen they cry in public\nand I have nothing to say.\n\nShe's been gone eleven years.\n\nI keep giving her away." },
  { id: 4, title: "Signal", genre: "Horror", author: "AI ✦", authorId: "ai", isAI: true, liked: false, saved: false, text: "Every night at 11:11,\nmy phone lights up.\n\nNo notification. No app.\n\nJust light.\n\nI turned it off once.\nLeft it in the drawer.\n\nIn the morning,\nmy neighbor knocked.\n\n\"Your phone,\" she said,\n\"was glowing under your door all night.\"\n\nI hadn't touched it.\n\nIt was still in the drawer." },
  { id: 5, title: "Cartography", genre: "Poetry", author: "Sela A.", authorId: "sela", isAI: false, liked: false, saved: false, text: "I have memorized\nthe map of your face\nin the dark—\n\nthe ridge of your brow,\nthe small scar\nyou got at seven\nfalling from a tree\nyou don't remember why you climbed.\n\nI trace it like a river\nI keep returning to.\n\nYou sleep.\n\nI travel." },
  { id: 6, title: "The Last Librarian", genre: "Sci-Fi", author: "Omi V.", authorId: "omi", isAI: false, liked: false, saved: false, text: "By 2091, only one library remained.\n\nNot because of fires or floods\nor the usual reasons.\n\nBut because Elsa refused to leave.\n\nThe city built around her.\nGlass towers. Delivery drones.\nAugmented everything.\n\nAnd still, every morning,\nchildren found their way to her door.\n\nNot for the books.\n\nFor the silence\nshe kept inside them." },
  { id: 7, title: "First Snow", genre: "Romance", author: "Dee M.", authorId: "dee", isAI: false, liked: false, saved: false, text: "He told me he'd never seen snow before.\n\nSo I drove him to the mountain\nat 5am in December.\n\nWe didn't talk much.\nJust stood there\nwhile it fell on us.\n\nHe held out his hand.\nWatched a flake melt.\n\nLooked at me like\nI had given him something\nI didn't know I had." },
];

export const PROFILES = {
  mara: { name: "Mara O.", bio: "Writing about small hours and smaller moments.", stories: 4, followers: 128 },
  teo: { name: "Teo K.", bio: "Sci-fi minimalist. Gravity enthusiast.", stories: 7, followers: 203 },
  jin: { name: "Jin R.", bio: "Flash fiction. Family. Memory.", stories: 12, followers: 440 },
  sela: { name: "Sela A.", bio: "Poet. Cartographer of faces.", stories: 6, followers: 89 },
  omi: { name: "Omi V.", bio: "Futures that feel like the past.", stories: 9, followers: 315 },
  dee: { name: "Dee M.", bio: "Love in ordinary moments.", stories: 5, followers: 177 },
  ai: { name: "Storyloom AI", bio: "AI-suggested stories. Human-first platform.", stories: 0, followers: 0 },
  you: { name: "You", bio: "New to Storyloom.", stories: 0, followers: 0 },
};
