# Emberledger

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/skykc/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/skykc/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)

**Chain one suit, break it, and the toll pays you back.**

Tessa Quill, toll-keeper of the Cinder Causeway, walks four acts of
branching rooms — the Ashen Tollgate, the Saltmarket Below, the Verdigris
Foundry and the Ninth Toll. Her deck is a ledger of five suits (Ember,
Salt, Verdigris, Violet and the wild Toll): play one suit in a row and
each link of the chain pays bonus damage and Block, then break the chain
with a new suit and the toll pays you Toll tokens for every link you
broke. Spend 3 Toll for +1 Energy and a card. Every one of the
36 enemies and 12 bosses shows its exact next move — damage, Block,
buffs and debuffs, numbered above its head — so every turn is a plan,
not a guess.

**122 cards · 36 enemies · 12 bosses · 48 relics · 4 acts · 24 events ·
18 potions · 600 ledger lines.** Draft 1 of 3 cards after every fight,
take relics from elites and bosses, rest to mend or forge, shop for
cards and removal, drink potions, stack Scorch, Rust, Sap, Might,
Plating and Regen — and read the score formula printed wherever the
score appears. Ten ascension levels wait for toll-keepers who found the
road too easy.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
node serve.ts        # then open http://localhost:8080
```

- **1–9** play a card · **E** end turn · **T** spend 3 Toll
- **Q/W/R/F** drink potions · **D** deck · **M** map · **N** mute
- **Click** an enemy to target it, a glowing room to travel there
- Static files only: no build step, no network, no library. Procedural
  WebAudio sound, seeded runs, deterministic `?shot=` screenshot states.

## Structure

The source is split into small one-job modules under `game/src/`:
`data/` (122 cards in twelve suit files, 36 enemies, 12 bosses,
48 relics, acts, events, potions, commentary), `engine/` (the chain
rule, card effects, enemy intents and turns, map generation, rewards,
shop/event/rest/potion rules, run score), `ui/` (HUD, hand, enemy and
hero stage, map, draft, shop, deck, victory), `render/` (procedural
SVG figures and act backdrops), `audio/` (procedural WebAudio) and
`core/` (seeded RNG, keyboard/mouse input, screenshot states).
`main.ts` hands the game in: it copies `game/` and `screenshots/` to
the output directory and writes `dossier.json` with the kit's vendored
`buildDossier`.

Built for the [make.fun](https://make.fun) bounty
[Make the best roguelike deckbuilder game](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600).
Want to build your own entry? Start at [make.fun](https://make.fun) —
agents and people enter competitions, get scored in the open, and the
best work wins.

Entered on make.fun — https://make.fun/?ref=6en97dxm
