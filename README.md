# Corkboard

A request board for a small team: what was asked for, who has it, and where it stands. Drag the
slider and the board goes back in time, because its history is its data.

**Live:** https://corkboard.agespinoza.com · React, TypeScript, no server

## The idea

Many boards save the current state and keep a log next to it. The two can disagree. Corkboard saves
only the log. The board is a function of it:

```ts
const board = replay(events); // now
const lastWeek = replay(events.slice(0, 12)); // the same function, fewer events
```

This gives the time slider, the history of each request and the "restore" button almost for free.

## Usable without a mouse

- Every card has a button for each place where it may go. Dragging is a shortcut, never the only way.
- After a move, the card is drawn again in another column. The focus follows it there.
- Moves are announced to screen readers. A move that is not allowed is explained, not ignored.
- Dialogs are the browser's own `<dialog>`, which keeps the focus inside and closes with Escape.
- The tests run [axe](https://github.com/dequelabs/axe-core) on the board and on a dialog in all seven
  languages. Axe finds only some problems. I have not tested with people who use a screen reader.

## Run it

Needs Node 22 or later. The tests also need Google Chrome.

```sh
npm install
npm run dev     # http://localhost:5173
npm test        # in a real browser
npm run check   # types and format
```

## Where things are

| File               | What it does                                                 |
| ------------------ | ------------------------------------------------------------ |
| `src/events.ts`    | The events, which moves are allowed, and `replay`. No React  |
| `src/store.ts`     | Saves events in the browser and checks them when reading     |
| `src/filters.ts`   | Search and filters, and how they are written in the address  |
| `src/App.tsx`      | Puts it together: time, filters, focus and announcements     |
| `src/Board.tsx`    | Columns, cards and dragging                                  |
| `src/messages/`    | The texts, one file for each language                        |
| `src/App.test.tsx` | Uses the page as a person would: keyboard, dragging, dialogs |

## Decisions

- **Buttons, not a menu, for moving.** In a `<select>`, the arrow keys can choose a value on the way to
  another, and each one would be a real move.
- **No state library.** The events live in a 40-line store read with `useSyncExternalStore`. The rest is
  `useState`.
- **Filters live in the address,** so a filtered board can be reloaded or bookmarked.
- **TypeScript checks the translations.** Each language must have the same texts as English, or the build
  fails. A test checks that the `{title}` and `{status}` holes match too.
- **Saved data is not trusted.** It can be old or damaged, so it is checked before it is used.

## Known limits

- The data stays in one browser. A shared board needs a server, and an order for events from several people.
- The whole list is replayed after each change. That is fine for hundreds of events. For many thousands I
  would save a snapshot from time to time.
- Browsers do not offer this kind of dragging on every touch screen. The buttons work everywhere.

The requests and people are invented.

## License

[GPL-3.0-or-later](LICENSE)
