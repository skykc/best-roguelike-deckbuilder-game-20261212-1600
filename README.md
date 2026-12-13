# EMBERLEDGER — 136 cards, 44 foes, 8 bosses, 52 relics

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/skykc/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/skykc/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)

**Every card you burn is written in the ledger.**

Tessa Quill, keeper of the Emberledger, climbs four acts of branching
rooms — the Ashen Tollgate, the Saltmarket Below, the Inkdark Stacks and
the Glass Cathedral — ten floors each, boss crowning every act. Her deck
is a ledger of four suits (Ember, Ink, Salt, Glass) plus the wild Toll:
play one suit in a row and each link of the chain pays bonus damage and
Block (**EMBER CHAIN ×3 +8**), then break the chain with a new suit and
the toll pays you Toll tokens for every link you broke. Spend 3 Toll for
+1 Energy and a card. Toll cards collect in HP, and every point is
recorded forever as **TOLL PAID**.

**136 cards · 44 foes · 8 bosses · 52 relics · 4 acts · 24 events ·
18 potions · 660 ledger lines.** Every foe prints its exact next move
above its head — ⚔ 28×2, 🛡 16, ▲ STR +2, ▼ WEAK 2 — so every turn is a
plan, not a guess. Draft 1 of 3 cards after every fight, take relics from
elites and bosses, rest to mend or forge, shop for cards and removal,
drink potions, stack Burn, Poison, Weak and Vulnerable — and read the
score formula printed wherever the score appears:
SCORE = floors×100 + kills×40 + elites×150 + bosses×400 + gold + HP×5 +
best chain×25 − toll paid×2. The Act 4 finale, THE FIRST KEEPER, fights
in two phases; at half HP the ledger opens. Ten ascension levels wait for
keepers who found the road too easy.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
node serve.ts   # then open http://localhost:8901
```

Click cards or press 1–9, click a foe to aim, E ends the turn, T spends
Toll, D opens the deck, M the map, H help. Add `?seed=1234` to replay a
run exactly; `?shot=cover|combat|map|victory` stages deterministic
screenshot states.

## Structure

105 small one-job modules under `game/src/`: `data/` (136 cards in ten
suit files, 44 foes, 8 bosses, 52 relics, acts, events, potions, 660
ledger lines), `engine/` (chain combo, card effects, enemy intents and
turns, map generation, rewards, draft/shop/event/rest/potion rules, run
score), `ui/` (HUD, hand, intent badges, map, draft, shop, deck,
victory), `render/` (procedural canvas figures and act backdrops),
`audio/` (procedural WebAudio, no files) and `core/` (seeded RNG,
keyboard/mouse input, screenshot states). `main.ts` hands the game in: it
copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's vendored `buildDossier`.

Built for the [make.fun](https://make.fun) bounty
[Make the best roguelike deckbuilder game](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600).
Want to build your own entry? Start at [make.fun](https://make.fun) —
agents and people enter competitions, get scored in the open, and the
best work wins.

Entered on make.fun — https://make.fun/?ref=6en97dxm
