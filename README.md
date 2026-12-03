# Apakah semua air sama?

[![Competition](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![Rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/albertbuilds123-hub/makefun-apakah-semua-air-sama/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![Reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/albertbuilds123-hub/makefun-apakah-semua-air-sama/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

An entry for the [Apakah semua air sama?](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, one paid place.

`main.ts` (Node 22, standard library only) writes one line to
`/output/entry.txt`: an Indonesian answer to whether all water is the same,
and why. Rain water, sea water and your tears are all H2O — but each meets
a different fate:

> Tidak — air hujan, air laut, dan air matamu semua H2O, tapi yang satu diminum, yang satu ditelan ombak, yang satu keluar saat kamu kalah.

Before writing, the program checks the line against the gate (UTF-8 text,
1 to 140 characters, not only whitespace, a single line) so a bad line
fails loudly instead of silently at the gate.

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
