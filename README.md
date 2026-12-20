<!-- Generated from readme.yml by LukeNeedham/ci-workflows (docs/readme.md). Edit readme.yml, not this file. -->
# Confident Mum

A playful picture book of basic Norwegian, for a family trip to Oslo.

## Description

A keepsake storybook for Mum. Nobody in the family speaks Norwegian except Mum, who marches into every travel snag
and solves it with a few confident words. Eight pages, each with three lines of rhyme, one standout Norwegian phrase,
its English meaning and a tap-to-play pronunciation. There is also a printable edition where each page carries a QR
code that plays the same audio.

## Getting started as a developer

Requirements: Node.js 24 and yarn.

```
git clone https://github.com/LukeNeedham/mum-oslo.git
cd mum-oslo
yarn install
yarn dev          # the site at http://localhost:3000
yarn lint         # the checks of CI
yarn format       # fix the formatting
yarn typecheck    # the types
yarn test         # unit tests
yarn build        # the production build
```

Every pull request gets a preview on Vercel, which CI links in a comment, and `main` is deployed by Vercel, so do not push to `main` for any other reason than to release.

Like all my websites, it follows the shared architecture and conventions (Next.js, TypeScript, Chakra UI, MVVM with every page split into a `Page` and a `PageContent`): see [ci-workflows](https://github.com/LukeNeedham/ci-workflows/blob/main/docs/next-js-app.md).

Pages are plain data in `src/domain/provider/StoryProvider.ts`. The illustrations in `public/assets/page-XX.png` are
placeholders until the real art is dropped in under the same names (the brief for each is in `docs/illustration-prompts.md`), and
the pre-recorded phrases go in `public/audio/page-XX.mp3` (scripts in `docs/audio-script.md`); until a file exists, the browser's own
Norwegian voice reads the phrase. Audio never starts by itself on the book pages.

## Wishlist

What is wanted next is in the [wishlist](https://github.com/LukeNeedham/mum-oslo/tree/main/wishlist), one Markdown file per idea.

## License

All rights reserved. See [LICENSE](LICENSE).
