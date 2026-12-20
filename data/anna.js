// ======================================================================
// ANNA.JS - Anna Williams guide text
// Copy this file to make a new character (shaheen.js ...) and replace
// the text. The id in the last line must match the file name.
// ======================================================================

window.MOKUJIN_CHARACTERS = window.MOKUJIN_CHARACTERS || {};

window.MOKUJIN_CHARACTERS.anna = {
  // ====== BASICS ======
  name: "Anna Williams",
  quote: "I MAIN HER",
  image: "images/anna.png",
  game: "Tekken 8",
  patch: "Ver.3.03.06",

  overview: "THE 50/50 Gambling queen. All or nothing character relying on her mixups to do damage. She's pretty toxic, and has a 20 frame unseeable launching low. All she needs to do is crouch and you're in a mix.",
  difficulty: "Easy",
  difficultyNote: "Her combos are kind, and her gameplay is pretty straightforward. She only gets hard if you are easy to read, and are too reliant on 50/50s.",
  playstyle: "Fast-paced and in your face. Consistent in accessing 50/50 situations via her d4,1b to CJM stance as well as her hammer chance stance. Stacks up mental pressure by making you aware of her sweep constantly, by crouching or crouch-inducing moves.",
  uniqueness: "No one else is this much of a gambling character despite tekken 8's shenanigans. She also funnily enough doesn't rely on heat at all for her mixups and her heat smash is 13 frames and high crushes.",

  // ====== QUICK STARTER GUIDE ======
  quickStart: [
    "df1,2f and mix them up with your options",
    "Dash block, keep the distance small and compact",
    "Hit them with the low pokes",
    "When their busy, crouch and watch for reactions",
    "Keep them guessing, THAT'S IT"
  ],

  // ====== STRENGTHS ======
  strengths: [
    "Easy access to her mixups, literally just crouch.",
    "Pretty good poking now in Tekken 8. Has the williams df1, and good fast poking lows.",
    "Her mixups hurt",
    "Intense pressure up close"
  ],

  // ====== WEAKNESSES ======
  weaknesses: [
    "Get blocked and you DIE",
    "Has no lows that hit hard while being relatively safe. The closest one is ss2.",
    "Bad punishment; Has no wallsplat options unless it's 14f.",
    "Whiff punishment is difficult too, requires execution and can put you at launch.",
    "No 15 frame while standing launcher",
    "Pretty weak range, her poking buttons require you to be close.",
    "No immediate counterhit launchers. Only through delayed strings, still very punishable.",
    "50/50 is steppable most especially the sweep"
  ],

  // ====== KEY MOVES ======
  keyMoves: [
    { move: "df1,2f", note: "Your main poking tool, gets you into hammer chance stance" },
    { move: "ff2",    note: "Fast tracking high that's also plus on block, takes down anyone that likes to move" },
    { move: "1+2",    note: "Good round opener, it's a tracking +14 mid that gives free booty engager on hit. It's +1 on block" },
    { move: "ss3",    note: "Her main plus frame on block (+4) move. It forces opponents to crouch." },
    { move: "d4,1",   note: "12 FRAME STARTUP LOW. This cancels into CJM if you hold back. This is your main ride or die move. You risk everything here, use this a lot lol" },
    { move: "db4",    note: "Fast low poke -13 goes to hammer chance" },
    { move: "df4",    note: "Fast low poke -15 but has counterhit properties, careful with this" },
    { move: "ws3",    note: "This is a beautiful counterhit tool for anyone looking to rush in on a crouching Anna. Guarantees a heat engager on counterhit." },
    { move: "fc df2", note: "The most toxic move in her arsenal. 20-frame low that launches, this is her mind game. Anna's entire existence revolves around this move." }
  ],

  // ====== PUNISHES ======
  standing: [
    { frames: "10f", move: "2,3",   note: "goes into CJM" },
    { frames: "13f", move: "b2,2",  note: "tracking, does nothing else" },
    { frames: "14f", move: "3+4",   note: "heat engager (booty)" },
    { frames: "14f", move: "f2,3",  note: "wall splat, short range" },
    { frames: "14f", move: "3,2",   note: "makes you crouch, has some range" },
    { frames: "15f", move: "df2",   note: "careful with the range, can be short" }
  ],
  whileStanding: [
    { frames: "11f", move: "ws3",   note: "goes to CJM, has counterhit properties (refer to key moves)" },
    { frames: "13f", move: "ws1,2", note: "goes to TOM (bazooka stance)" },
    { frames: "14f", move: "ws3+4", note: "booty. You can do this move while standing too" },
    { frames: "16f", move: "ws2",   note: "launcher" }
  ],

  // ====== COMBOS (each string is one paragraph) ======
  combos: [
    "All her combos mostly revolve around hammer chance 2,1 and 2,2 (tornado). Nothing much, that's her most optimal.",
    "Using her heat burst in combos can be a little weird though, the default is after HC.2,2 you press 3 (CJM) and do it there. She doesn't have a long heat burst. Then her ender is mostly always uf3 into db2 TOM 2.",
    "She has good mixups after her wall combo though, usually df3,2 into either df3b for CJM or db2 for TOM. Up to the user."
  ],

  // ====== NICHE STUFF ======
  niche: [
    "Delay the living shit out of 1,2,1. The 3rd hit on counterhit will give you a free 4 for a high launcher. If people duck it, then do 2 for a low reward but not launchable option.",
    "uf1,3 again, delay the second hit. You can fake a whiff and hit the 3 for a counterhit launch. Although it's launch punishable you can space it properly in which you won't die for trying it.",
    "Use your rolls (df) after CJM. If you do 3, it's a counterhit launcher, if you do 4, it's a launching high. If you do nothing, it's a crouch mixup.",
    "There's a mindgame in ws3. People can't just mindlessly rush you especially if you've been knocked down. This forces people to play it small, and there's where you can do your thing.",
    "On the TOM stance, it's better to go into CJM into up 2 instead of doing just the raw TOM 2. (Ex. HC.2,2 -> 3 -> CJM u2 / ch db2 -> 3 -> CJM u2) it does more damage that way."
  ]
};
