# Mortal Qualia

[Play Mortal Qualia](https://stared.github.io/advent-of-slop-12-philosophers-fighting/) · [Advent of AI Slop](https://advent-of-slop.quesma.com), day 12

As Daniel Dennett, fight Descartes, Mary, Nagel, Searle and Chalmers. Land three hits before you take three. Pick a move by tapping, pressing 1–3, or using the arrow keys and Enter. A knockout lets you retry the current bout. A concession costs your opponent a heart. A counter costs you one. Every choice costs one fighter a heart, so a fight lasts three to five turns.

## Sources

The dialogue is fictional. Mary is the scientist in Frank Jackson’s thought experiment. The fights draw on [dualism](https://plato.stanford.edu/entries/dualism/), [Mary’s room](https://plato.stanford.edu/entries/qualia-knowledge/), [Nagel’s bat](https://news.harvard.edu/gazette/story/2026/12/what-is-it-like-to-be-thomas-nagel/), [Searle’s Chinese room](https://plato.stanford.edu/entries/chinese-room/) and [philosophical zombies](https://plato.stanford.edu/entries/zombies/). A win means finding a counterargument. The debates are still open.

[Press Start 2P](https://fontsource.org/fonts/press-start-2p) is bundled locally. The dialogue lettering, sprites and Web Audio effects are original. [Mopan’s pixel art guide](https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai) informed the animation timing and pixel grid.

## How it was made

Codex with GPT-6 wrote the TypeScript and drew the game on a low-resolution canvas. Exact token usage was unavailable. The game runs entirely in the browser.

Run `pnpm install`, then `pnpm dev`. Use `pnpm build` to typecheck and build for GitHub Pages.

Run `node --test tests/fights.mjs` with Node 22.18 or newer to check every dialogue route and the narrowest phone layout.
