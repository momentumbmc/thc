# THC website: design notes

White space, square corners, light headlines, hairlines and a dot grid. Inside that quiet frame sit full-bleed photo cards with one thing moving in each. They grow when you point at them and open when you press them. Beside them there is one large block drawing to a page.

Plain HTML, CSS and JavaScript. No framework and nothing to install. Open `index.html` and it runs.

## Who it's written for

Mid-sized and larger companies, technology firms, startups, and hospitals and healthcare groups. The reader is a founder, a chief executive, a managing director or a head of department, with several levels of people between them and the work.

- Examples come from factories, software teams, warehouses, building sites, campuses and hospitals. No shops, hotels or restaurants as customers, and nothing that only fits a family firm.
- The sample figures belong to one company with a turnover of about ₹190 crore: ₹28 crore in salaries, 96 machines under contract, 450 paid users of one piece of software. Keep a new sample in proportion, and mark it as a sample.
- Pictures from home stay, like the pressure cooker, the roof in the monsoon and the dinner table. They explain an idea and say nothing about the size of the customer.
- Software is bought for one main job and does it. What gets lost is the work between two programs, because nobody planned it. Don't write that software lies unused.
- AI is a tool without a job of its own. What's missing is the strategy, so the page talks about vacancies, job descriptions and probation.
- Write for everybody. Everyday words, one thought to a sentence, and hardly ever more than 20 words in one. A headline says the point, so somebody who reads only the headlines still gets the story. If a technical word has to stay, explain it on the spot: "neuroscience, the science of how the brain thinks and feels". Simple doesn't mean cold. A patient waiting or a letter left in a school bag says more than an idea does.
- About tells one story from top to bottom. A letter about a school trip stays in the bag at dinner and comes out where the name is explained, and a letter from school is one of the papers at the end. The founder's story comes straight after the name, and the studies come after the story.
- The heart of About is the founder's discovery: a company is a person in law, and it's also an individual with feelings. So you can ask it what's wrong. It often says "nothing", as people do at dinner. That "nothing" is the noise in the machine, and the leak in the business is the part that has failed.
- What a study shows is said in one or two sentences with its source beside it. Say who was asked and where, and leave out anything the study doesn't show. India's rank and the two bars on About come out once a year, so look them up again every spring.
- The founder's years, company names and the order of events on About are the founder's own account. Add no date, name or detail that hasn't come from them.

## Where things are

| File | What it holds |
|---|---|
| `assets/css/system.css` | Colours, type, spacing, the grid and print |
| `assets/css/components.css` | Header, menus, buttons, cards, icons, form, footer and the home page sections |
| `assets/css/graphics.css` | The hero picture, the office, the four Monday pictures, the elephant, the moving card photos and the papers in the closing band |
| `assets/css/pages.css` | Figures that belong to one inner page |
| `assets/js/site.js` | Menus, cards, carousels, and drawings that run while you can see them. Loaded on every page |
| `assets/js/home.js` | The switch in the empty office, the seven-question test, the four doors of Monday morning, and the lists that fold on a phone: the industries on Home and the studies on About |
| `assets/js/contact.js` | The form |

The header, menus, footer and icons are written out in every page, so a change there has to be made in all fourteen. A service card and its moving photo are written out on every page that shows the card, and look the same on each. Drawings sit in the page they belong to, as SVG.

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

Four colours live outside the table: `#7A35A6` is the purple card and the purple door on the home page and the people's half of the AI blueprint, dark enough for white words. `#FFDB91` marks a line on a paper, `#1B3F8F` is the ink of the signatures, and `#7F909E` is the bar for "The world" on About.

## Type

IBM Plex Sans. Light 300 for headlines, 400 for text, 500 and 600 for labels and buttons.

- Every headline is the same size, `--t-head` (30 to 56px). There's one exception, "What changes once the leak is closed" on the home page, and only from 44rem up.
- Below it come `--t-large`, `--t-title`, `--t-lead`, `--t-body` and `--t-xs`.
- Text to be read is 16px or larger and lines stay under 75 characters. A source sits beside its fact, in 14px.
- Words inside a drawing never go under 11px on screen. Drawings shrink with the page, so `--say` sets a larger size for them when space is tight.

## Spacing

One fluid scale, `--s-1` (8px) to `--s-7` (40 to 84px). A section has `--s-7` above and below, a tight one `--s-6`. `--gutter` is the page edge, `--gap` the space between columns.

## The grid

A block starts in one of two places: at the left margin or in the middle of the page. Rows of four share those same two lines.

| Class | What it does |
|---|---|
| `.wrap` | Page width with safe edges, up to 1584px |
| `.halves` | Two columns from 44rem, one below that. `.full` takes both, `.at-foot` sits at the bottom of its row |
| `.halves--art`, `.art` | Text on the left with one drawing beside all of it. On a phone the drawing comes after the first block |
| `.lines` | A list set as a table: name on the left, text on the right. With `data-fold` it folds on a phone like the industries, and `.tap` is the line above it that says so |
| `.trades` | The industries on the home page, in four columns, two or one. On a phone they fold to eight names, and each opens its text |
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
- On a phone a picture is only as tall as it has to be, with the words right under it and one thing moving in it. If a page gets long there, cut the picture and leave the words.
- At the top of a page, `--room` is the part of the photo that stays clear of the words on a phone and `--foot` is the empty foreground cut off below it. Both belong to the photo, so set them again when you change it.
- Growth, technology and AI is three services on one page. The second and the third open with a photo of their own, like the top of a page. `.leadspace--hung` is for a photo of something that hangs: on a phone it comes out from under the button and not from an edge.

## Monday morning

Four doors on the home page, one for each kind of reader. The section before it asks what would happen if you switched off your phone for ten days, and this is the Monday it goes back on. Each door shows what is waiting: a phone, one month's money, a boardroom, a hospital's service contract.

- From 70rem up the doors stand side by side and one is always open. `--x` and `--y` say where a picture stands while its door is closed, so the slice you see is the part that matters.
- On phones and tablets they lie one under the other, and each opens and closes. The name you press stays under your finger. The page only moves up if the text would open below the screen.
- Every figure in them adds up. Money in is money out, and the four bars make the ₹4.2 crore.

## Card photos

A photo lies in `.live__plate`, and everything that moves in it is placed in pixels of the photo, 800 by 1192. `--zoom` and `--at` set how near the camera stands. In a frame wider than it is tall, on phones and in an opened card, `--look-x` and `--look-y` name the point that sits in the middle.

AI adoption is the ninth card. From 62rem up it runs across the whole row, with its words on the dark side of the photo and all of them there from the start. That's why its photo is a wide one, 1840 by 840. In every other frame you see the part around the staff card.

While the cards are swiped, the photo is on top and all of the words stand below it. In a row of four the photo fills the card and the text comes when you point at it.

## Block drawings

Every place and thing is built from blocks seen from the same corner, two steps across for one step down. The top face is the lightest and the right one the darkest. White and pale blue make the setting, blue the business, purple the one thing you should look at, amber the loss and green the repair. People are small and plain.

The room on Growth, technology and AI is one drawing in four states: `follow`, `draw`, `choose` and `install`. The step you're reading puts its name in `data-on` on the box around the drawing, and `pages.css` shows and hides the parts. `data-steps` names the state it starts in, and that one has to make sense on paper too.

The AI blueprint under it is type on two coloured halves. Each half has its part of a plus cut out of the edge, and from 44rem up they slide together as the sheet comes into view.

## The closing band

The blue band that offers a meeting shows three papers from somebody's desk, with real writing on them. It ends every page except Talk to us, where it comes first, and the 404. The page's own paper is in front: the duty roster on Hospitals, the purchase order on Costs and buying. The front one says "Sample", and each has one line marked in amber, the one that costs money.

Phones show two papers with shorter tables and closer lines, so the marked line stays in sight.

## Shape and depth

Square corners. The phone sheets have rounded top corners because that's how sheets look on a phone, and round controls stay round.
One soft shadow, `--lift`, for things that float above the page.

## Motion

- `--ease-card` for cards, `--ease-sheet` for phone sheets.
- The header shows the whole name at the top of a page and closes up to T—HC as soon as the page scrolls, spaced like the short logo in the brand folder. The small letters melt away together, then the dash, H and C slide up to the T, go a little too far and settle. Back at the top it opens the other way round. The T never moves. The full logo with the smiley is in the footer only.
- A page opened from one that was scrolled starts with T—HC, and the name opens up from there.
- On wide screens both rows of the header stay on top, and the name closes up in the first one. `--bars` is the room they take. Whatever waits near the top, and every jump to a section, counts from it. Phones and tablets have one row and the tab bar.
- The hero tells one 20 second story, round and round. A leak shows up in the chart, the rocket burns amber until it's closed, then profit climbs and the rocket takes off.
- From 44rem up, "What changes once the leak is closed" waits near the top while its four cards come up to it, then they move on together. The cards never cover the words. `--stop` is where the headline waits, and `--from` is how far below its place each card starts.
- Whatever moves could move like that in a room. Hot tea steams and a cooker in a shop doesn't. A tag turns on its string, a page lifts in a draught, a staff card swings on its strap, the lamp on an overloaded extension board flickers, and somebody in the back row holds a laser pointer.
- Every drawing keeps moving, and nobody should see it start again. A part turns, moves on by exactly one repeat, or goes there and back. Give the parts different speeds, so the picture as a whole never looks the same twice.
- Put `data-scene` on the box around a drawing and end each `animation` with `var(--play)`. `site.js` then runs it while it's on screen, rests it when it isn't, and stops all of them with the page's one pause button. Behind a closed door of Monday morning a drawing rests too.
- In an endless loop only `transform` and `opacity` change, and the moving parts come last in the SVG, so everything that stands still stays one picture. That's what keeps older phones smooth.
- Lines that march, like rain, drips and belts, are drawn a repeat or two longer than you see, moved in one piece and cut off by a clip path.
- Papers, line icons, the photos at the top of a page and charts that are there to be read stand still. In a card photo one thing moves.
- On phones a new page slides in and slides back out when you return. Pages opened from the tab bar fade in.
- The plain styles are always the finished picture. In print or without JavaScript that's what people see. With reduced motion they see it too, until they press play.

## Pictures

Card pictures are everyday Indian objects on a plain coloured backdrop, lit blue from the left and violet from the right. The top half is left empty for words.

| File | Size | Where |
|---|---|---|
| `people-1600.webp`, `people-1000.webp` | 1600 × 827, cut out | Home, the two people at the table |
| `wall-1200.webp` | 1200 × 620 | Home, the wall behind them |
| `card-….webp` | 800 × 1192 | Cards, and page tops on phones |
| `card-…-plain.webp` | 800 × 1192 | Cards. The cooker without its tag, the pot without the splash and the tumblers without the string, because the page draws those itself |
| `steam-1.webp`, `steam-2.webp` | 256 × 512 | Cards, two veils of steam that repeat from top to bottom |
| `splash.webp` | 380 × 190 | The Growth card, where the drop lands |
| `wide-….webp` | 1840 × 840 | Page tops on wide screens, and the openings of Technology implementation and AI adoption |
| `wide-ai-plain.webp`, `ai-tag.webp` | 1840 × 840, 440 × 840 cut out | The AI adoption card: the wall, and the staff card with its strap and shadow, which swings |
| `chair-….webp` | 388 × 664, on white | Not in use. Home had four chairs where Monday morning is now |
| `dinner-table.webp` | 1200 × 896 | About |
| `share.jpg` | 1200 × 630 | Shown when a link is shared |

Keep the same names and sizes when you replace one, and update its `alt` text.

## The form and the booking link

`contact.html` has `data-endpoint=""` on its form. Put the address of a form service there and messages are sent straight from the page. While it's empty, the visitor's own email app opens with the message filled in.

Every booking button points to `https://zcal.co/happinesscompany/client`.
