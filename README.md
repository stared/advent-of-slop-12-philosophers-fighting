# Mortal Qualia

[Play Mortal Qualia](https://stared.github.io/advent-of-slop-12-philosophers-fighting/) · [Advent of AI Slop](https://advent-of-slop.quesma.com), day 12

As Daniel Dennett, fight Descartes, Mary, Nagel, Searle and Chalmers. Land three hits before you take three. Choose between two replies by tapping, pressing 1 or 2, or using the arrow keys and Enter. A knockout lets you retry the current bout. An objection can land even when your opponent has a reply. A counter costs you a heart. Every choice costs one fighter a heart, so a fight lasts three to five turns.

## Sources

The exchanges are fictional. A knockout wins the bout and leaves the philosophical question open.

- Descartes defends the union of mind and body in the [Sixth Meditation](https://www.earlymoderntexts.com/assets/pdfs/descartes1641_3.pdf). Dennett takes up [Elisabeth’s challenge about how a mind moves a body](https://plato.stanford.edu/archives/spr2025/entries/continental-rationalism/).
- Mary is the scientist in [Frank Jackson’s thought experiment](https://plato.stanford.edu/entries/qualia-knowledge/). The apple and the blue banana play out rival intuitions. Dennett tells the banana story in [What RoboMary Knew](https://zoo.cs.yale.edu/classes/cs471/13s/13s-papers/dennett-robomary.pdf).
- Nagel asks how far an objective description can capture the bat’s point of view in [What Is It Like to Be a Bat?](https://faculty.las.illinois.edu/rrushing/395/ewExternalFiles/Nagel.pdf).
- Searle answers the systems and robot objections in [Minds, Brains, and Programs](https://www.cs.tufts.edu/comp/50cog/readings/searle.html).
- Chalmers describes the [zombie twin](https://consc.net/zombies-on-the-web/) and defends the step from [conceivability to possibility](https://consc.net/papers/2dargument.pdf).

[Press Start 2P](https://fontsource.org/fonts/press-start-2p) is bundled locally. The dialogue lettering, sprites and Web Audio effects are original. [Mopan’s pixel art guide](https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai) informed the animation timing and pixel grid.

## How it was made

Codex with GPT-6 wrote the TypeScript and drew the game on a low-resolution canvas. Exact token usage was unavailable. The game runs entirely in the browser.

Run `pnpm install`, then `pnpm dev`. Use `pnpm build` to typecheck and build for GitHub Pages.

Run `node --test tests/fights.mjs` with Node 22.18 or newer to check every dialogue route and the narrowest phone layout.
