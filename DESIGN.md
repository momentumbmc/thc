# THC website: design notes

White space, square corners, light headlines, hairlines and a dot grid. Inside that quiet frame sit full-bleed picture cards that grow when you point at them and open when you press them, and one large block drawing to a page.

Plain HTML, CSS and JavaScript. No framework and nothing to install. Open `index.html` and it runs.

## Where things are

| File | What it holds |
|---|---|
| `assets/css/system.css` | Colours, type, spacing, the grid and print |
| `assets/css/components.css` | Header, menus, buttons, cards, icons, form, footer and the home page sections |
| `assets/css/graphics.css` | The hero picture, the office, the elephant and the papers in the closing band |
| `assets/css/pages.css` | Figures that belong to one inner page |
| `assets/js/site.js` | Menus, cards, carousels, and drawings that start when you reach them. Loaded on every page |
| `assets/js/home.js` | The switch in the empty office and the seven-question test |
| `assets/js/contact.js` | The form |

The header, menus, footer and icons are written out in every page, so a change there has to be made in all fourteen. Drawings sit in the page they belong to, as SVG.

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

Three colours live outside the table: `#7A35A6` is the purple card on the home page, dark enough for white words. `#FFDB91` marks a line on a paper, and `#1B3F8F` is the ink of the signatures.

## Type

IBM Plex Sans. Light 300 for headlines, 400 for text, 500 and 600 for labels and buttons.

- Every headline is the same size, `--t-head` (30 to 56px). There's one exception, "What changes once the leak is closed" on the home page.
- Below it come `--t-large`, `--t-title`, `--t-lead`, `--t-body` and `--t-xs`.
- Text to be read is 16px or larger and lines stay under 75 characters. A source sits beside its fact, in 14px.
- Words inside a drawing never go under 11px on screen. Drawings shrink with the page, so `--say` sets a larger size for them when space is tight.

## Spacing

One fluid scale, `--s-1` (8px) to `--s-7` (48 to 84px). A section has `--s-7` above and below, a tight one `--s-6`. `--gutter` is the page edge, `--gap` the space between columns.

## The grid

A block starts in one of two places: at the left margin or in the middle of the page. Rows of four share those same two lines.

| Class | What it does |
|---|---|
| `.wrap` | Page width with safe edges, up to 1584px |
| `.halves` | Two columns from 44rem, one below that. `.full` takes both, `.at-foot` sits at the bottom of its row |
| `.halves--art`, `.art` | Text on the left with one drawing beside all of it. On a phone the drawing comes after the first block |
| `.lines` | A list set as a table: name on the left, text on the right |
| `.trades` | The industries on the home page, in four columns, two or one |
| `.rail` | Four columns when there is room, a swipe carousel when there isn't |
| `.stack`, `.cluster` | Vertical rhythm, and rows that wrap |

These look at the space they're given (container queries), not at the size of the device. Media queries are kept for what changes with the device itself: the menus, picture crops, hover, reduced motion and print. Below 68rem the two menus at the top give way to the tab bar.

## The hero picture

The picture on the home page sits on a board of square cells, 30 units to a cell. Phones get 12 × 16 cells and wider screens get 25 × 21. `--u` is one unit, so the whole picture grows and shrinks together.

There's a dot in the middle of every cell, and each shape covers whole cells. Keep to that if you move something, and edit the rows of dots under it in `index.html` (`dots__small` for phones, `dots__wide` for the rest). Otherwise an edge will cut a dot in half. The dots behind the four labels are left out for the same reason.

## Laying out a page

- One large drawing to a page, with room around it. The rest is type, tables and lists.
- Line icons name a service, an industry or a stage. Each has one amber dot. They're never decoration beside a paragraph.
- A service page ends with a row of picture cards for other services, under a headline written for that page, and then the closing band.
- At most one or two things move as you scroll.

## Block drawings

Every place and thing is built from blocks seen from the same corner, two steps across for one step down. The top face is the lightest and the right one the darkest. White and pale blue make the setting, blue the business, purple the one thing you should look at, amber the loss and green the repair. People are small and plain.

## The closing band

The blue band that offers a meeting shows three papers from somebody's desk, with real writing on them. It ends every page except Talk to us, where it comes first, and the 404. The page's own paper is in front: the duty roster on Hospitals, the purchase order on Costs and buying. The front one says "Sample", and each has one line marked in amber, the one that costs money.

Phones show two papers with shorter tables, so the marked line stays in sight.

## Shape and depth

Square corners. The phone sheets have rounded top corners because that's how sheets look on a phone, and round controls stay round.
One soft shadow, `--lift`, for things that float above the page.

## Motion

- `--ease-card` for cards, `--ease-sheet` for phone sheets.
- The hero tells one 20 second story. A leak shows up in the chart, the rocket burns amber until it's closed, then profit climbs and the rocket takes off. It has a pause button and stops when it's off screen.
- "What changes once the leak is closed" waits near the top while its four cards come up to it, then they move on together. The cards never cover the words. `--stop` is where the headline waits, `--wait` is how long, and `--from` is how far below its place each card starts.
- Drawings on inner pages play once, when you reach them, and finish within five seconds. Anything longer needs a control, like the switch in the office.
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
| `chair-….webp` | 388 × 664, on white | Home, the four chairs. The page tints the wall behind each one |
| `dinner-table.webp` | 1200 × 896 | About |
| `share.jpg` | 1200 × 630 | Shown when a link is shared |

Keep the same names and sizes when you replace one, and update its `alt` text.

## The form and the booking link

`contact.html` has `data-endpoint=""` on its form. Put the address of a form service there and messages are sent straight from the page. While it's empty, the visitor's own email app opens with the message filled in.

Every booking button points to `https://zcal.co/happinesscompany/client`.
