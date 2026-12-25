# THC website: design notes

White space, square corners, light headlines, hairlines and a dot grid. Inside that quiet frame sit full-bleed picture cards that grow when you point at them and open when you press them.

Plain HTML, CSS and JavaScript. No framework and nothing to install. Open `index.html` and it runs.

## Where things are

| File | What it holds |
|---|---|
| `assets/css/system.css` | Colours, type, spacing and the grid |
| `assets/css/components.css` | Header, menus, buttons, cards, form, footer |
| `assets/css/graphics.css` | Home page drawings and the elephant |
| `assets/css/pages.css` | Figures that belong to one inner page |
| `assets/js/site.js` | Menus, cards, carousels. Loaded on every page |
| `assets/js/home.js` | The ceiling fan and the seven-question test |
| `assets/js/contact.js` | The form |

The header, menus and footer are written out in every page, so a change there has to be made in all fourteen.

## Colour

| Name | Value | Use |
|---|---|---|
| `--ink` | `#051C2C` | Text, dark bands, footer |
| `--blue` | `#1868DB` | Buttons, links, profit |
| `--blue-deep` | `#042A76` | Pressed buttons, deep bands |
| `--pale` | `#EDF5FF` | Top of a page, quiet bands |
| `--grey` | `#F4F4F4` | Quiet panels |
| `--purple` | `#B159DF` | Second colour in drawings. Never small text on white |
| `--amber` | `#FCA701` | A leak. Only where money or time is being lost |
| `--green` | `#82B536` | A leak that has been closed |
| `--lime` | `#D9FF00` | Keyboard focus on dark bands |

Amber always means a loss. If it turns up as decoration, the drawings stop making sense.

## Type

IBM Plex Sans. Light 300 for headlines, 400 for text, 500 and 600 for labels and buttons.
Sizes are fluid, from `--t-xs` to `--t-display`. Text to be read is 16px or larger and lines stay under 75 characters.

## Spacing

One fluid scale, `--s-1` (8px) to `--s-7` (64 to 120px). `--gutter` is the page edge, `--gap` the space between columns.

## The grid

| Class | What it does |
|---|---|
| `.wrap` | Page width with safe edges, up to 1584px |
| `.twelve` | Twelve columns. Each block sets `--from` and `--span` |
| `.grid` | As many equal columns as fit. Set `--cols` (most) and `--min` (narrowest) |
| `.quad` | Four columns, then two, then one, so there are never three and a leftover |
| `.halves` | Two halves that stack by themselves |
| `.lines` | A list set as a table: name on the left, text on the right |
| `.rail` | A grid when there is room, a swipe carousel when there isn't |
| `.stack`, `.cluster` | Vertical rhythm, and rows that wrap |

These look at the space they're given (container queries), not at the size of the device. Media queries are kept for what changes with the device itself: the menus, picture crops, hover, reduced motion and print.

## The hero picture

The picture on the home page sits on a board of square cells, 30 units to a cell. Phones get 12 × 16 cells and wider screens get 25 × 21. `--u` is one unit, so the whole picture grows and shrinks together.

There's a dot in the middle of every cell, and each shape covers whole cells. Keep to that if you move something, and edit the rows of dots under it in `index.html` (`dots__small` for phones, `dots__wide` for the rest). Otherwise an edge will cut a dot in half.

## Laying out a page

- One main figure to a page, with room around it. The rest is type, tables and lists.
- No drawing beside every paragraph, and no row of icons.
- Two sections in a row shouldn't have the same layout. Change where the text starts, or its size.
- At most one or two things move as you scroll.

## Shape and depth

Square corners. The phone sheets have rounded top corners because that's how sheets look on a phone, and round controls stay round.
One soft shadow, `--lift`, for things that float above the page.

## Motion

- `--ease-card` for cards, `--ease-sheet` for phone sheets.
- The hero tells one 20 second story. A leak shows up in the chart, the rocket burns amber until it's closed, then profit climbs and the rocket takes off. It has a pause button and stops when it's off screen.
- On phones a new page slides in and slides back out when you return. Pages opened from the tab bar fade in.
- The plain styles are always the finished picture and the animation is the way there. With reduced motion, in print or without JavaScript, people see the finished picture.

## Pictures

Card pictures are everyday Indian objects on a plain coloured backdrop, lit blue from the left and violet from the right. The top half is left empty for words.

| File | Size | Where |
|---|---|---|
| `people-1600.webp`, `people-1000.webp` | 1600 × 827, cut out | Home, the two people at the table |
| `wall-1200.webp` | 1200 × 620 | Home, the wall behind them |
| `card-….webp` | 800 × 1192 | Cards, and page tops on phones |
| `wide-….webp` | 1840 × 840 | Page tops on wide screens |
| `chair-….webp` | 388 × 664 | Home, the four chairs |
| `dinner-table.webp` | 1200 × 896 | About |
| `share.jpg` | 1200 × 630 | Shown when a link is shared |

Keep the same names and sizes when you replace one, and update its `alt` text.

## The form and the booking link

`contact.html` has `data-endpoint=""` on its form. Put the address of a form service there and messages are sent straight from the page. While it's empty, the visitor's own email app opens with the message filled in.

Every booking button points to `https://zcal.co/happinesscompany/client`.
