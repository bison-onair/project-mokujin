// ======================================================================
// SHAHEEN.JS - Shaheen guide text
// ======================================================================

window.MOKUJIN_CHARACTERS = window.MOKUJIN_CHARACTERS || {};

window.MOKUJIN_CHARACTERS.shaheen = {
  // ====== BASICS ======
  name: "Shaheen",
  quote: "Who?",
  image: "images/shaheen.png",
  game: "Tekken 8",
  patch: "Ver.3.03.06",

  overview: "Probably the strongest character in just pure \"Tekken\". All-rounder with great poking and a scary crouch game.",
  difficulty: "Medium",
  difficultyNote: "He's not really easy if you're new, but his moves are very strong and basic. His combos if optimal are VERY hard, and there are certain quirks to his moves that make him hard to master.",
  playstyle: "Shaheen is consistently good, he plays at short and medium range, and has flexible styles. He can be aggressive and patient, his identity is more on the hands of the user than the character itself.",
  uniqueness: "He has a charge move (hold down then u+2). Aside from that, ironically being that basic is what makes him unique especially in Tekken 8. He doesn't need to rely on his stances to be scary.",

  // ====== QUICK STARTER GUIDE ======
  quickStart: [
    "You play him however you like. Aggressive, defensive, mixup based? Your call",
    "Just make sure to be sharp with your punishments, this starts your momentum for offense and if you suck you'll be wasting those good moves",
    "Use d3 as the main low as it has great tracking, high crush, and frame trap SNK.1 (+14)!",
    "Use his crouch mixup a lot, this is your main Tekken 8 thing. You can really kill people's defenses with just the slide and ws1 if you wanna be safe"
  ],

  // ====== STRENGTHS ======
  strengths: [
    "Amazing neutral tools",
    "ss1+2... +3 on block, CH knockdown / wallsplat, is also named \"Haboob\"",
    "Good slide mixup",
    "Beautiful hopkick"
  ],

  // ====== WEAKNESSES ======
  weaknesses: [
    "Lacks unpredictability",
    "Doesn't have much knowledge checks",
    "Wallsplat punishes start only 14 frames onwards"
  ],

  // ====== KEY MOVES ======
  keyMoves: [
    { move: "ss1+2",        note: "Best move in his arsenal, abuse this as much as you can. Counterhit knockdown into b4 or a wallsplat. +3 on block, +22 on hit with the sitting animation thing." },
    { move: "d* u+2",       note: "Charge move, hold down and then press u+2. This is a guard break in heat giving you +13. You can hide the charge by doing other moves, like df4,1. This can be used while in SNK." },
    { move: "d3",           note: "High crush and tracking low. This goes into stance after holding df after. SNK.1 is a frame trap on hit." },
    { move: "db2",          note: "You could confirm this with db2,1. If people are looking to duck it, hold df after to go into SNK. Easy stance access." },
    { move: "f4",           note: "Fast tracking high that wall splats on normal hit. Very good move to just throw out. It's also 0 on block." },
    { move: "FC df4,1",     note: "Really just do FC df4df to go into SNK. Mixup machine there. Also if people block the first hit and punish immediately, they'll get hit by the 2nd hit." },
    { move: "uf4",          note: "HOPKICK!!! Good reach, low crush. Looks very cool" },
    { move: "fb2",          note: "Pretty spammable move, has some crushing properties and removes grey health" },
    { move: "b2",           note: "Underrated move, doesn't do much damage but removes grey health and has phantom range, use this to whiff punish small moves" },
    { move: "b1",           note: "Heat engager, also makes Shaheen crouch, meaning you can do slide after this" },
    { move: "FC df,d,df+3", note: "Slide, SNK.2 is guaranteed after. Keep people on edge with this" },
    { move: "df3",          note: "Almost no one knows this is -13, tracking mid that guarantees b4 on hit" },
    { move: "1,2,3 / 1,2,4", note: "GClef. Guaranteed on counterhit, great panic moves" },
    { move: "1,2,2",        note: "3rd hit is a counterhit launcher, delayable!" },
    { move: "4,1",          note: "13f counterhit launcher, can be ducked though so careful with it" },
    { move: "b3",           note: "+1 on block mid, +14 on counterhit. Forces opponents to crouch" },
    { move: "ws1",          note: "Very good move, +14 on counterhit, -2 on block. You can use this and sidestep after it gets blocked" },
    { move: "wr2",          note: "Good plus on block move, wall splats, abusable, MID" }
  ],

  // ====== PUNISHES ======
  standing: [
    { frames: "10f", move: "2,3",    note: "goes into SNK" },
    { frames: "12f", move: "f2,3",   note: "good range, knocks down (not wallsplat though) punish MOST things with this, armors, hopkicks, launchers, yep" },
    { frames: "13f", move: "f:b2",   note: "(if you can do it properly), it's a just frame, but it's not really that hard since you can buffer it. Use this if they have a lot of grey health or just good damage" },
    { frames: "14f", move: "db2,1",  note: "Heat engager, wall splat. This is guaranteed in a lot of moves on counterhit. This is what you use to punish those low heat smashes usually" },
    { frames: "14f", move: "df4,3",  note: "wall splat, not a heat engager. Use this if you don't want to use heat yet or for certain sidestep setups" },
    { frames: "15f", move: "df2",    note: "launcher and safe" },
    { frames: "15f", move: "uf4",    note: "launcher, and stronger with longer range" }
  ],
  whileStanding: [
    { frames: "11f", move: "ws4",    note: "normal ahh move" },
    { frames: "13f", move: "ws3,3",  note: "knockdown / wallsplat. Good move" },
    { frames: "16f", move: "ws2",    note: "PAINFUL move, it's launch punishable, use this to punish sweeps. For -15 use hopkick" }
  ],

  // ====== COMBOS (each string is one paragraph) ======
  combos: [
    "Shaheen has basically two sides to his combos. Easy or HARD AS HELL.",
    "For the easy ones, it's usually using f2,3 for Tornado OR the new move 3+4.",
    "For the hard ones, it's using the ws3 loop. Usually 3 times with the last being ws3,3 for Tornado. Also use SNK.df2 before heat bursts. He also has some side switch shenanigans with ff3."
  ],

  // ====== NICHE STUFF ======
  niche: [
    "Delay 1,2,2; Saved me from dying a lot, many people want to press after 1,2 so yeah. Try to also do 1,2,2df as it cancels the last hit and transitions into SNK stance. Free layering!",
    "He can wavedash now. df3+4 (SNK stance) works while crouching too. So just spam df3+4 db df3+4 db yada yada",
    "SNK.df1,2 can be delayed. Use this to catch people off-guard AND take off their grey health. This also does chunky damage",
    "df4,1 into u2 for the charged move, same with 2,3df into u2. You can do the charge motion while in SNK.",
    "I barely have any niche things to say Shaheen is quite straightforward lol"
  ]
};
