---
keywords: phone, smartphone, iPhone, Android, mobile, cards, card view, swipe, swipe gesture, quick add, multi-select, long press, database on the phone
---

# Databases on phones

On phones Flowplan shows table views as a list of cards instead of a wide grid. That goes for the browser and for the iPhone and Android apps, which show the web app. On tablets and larger screens everything stays as it is.

## Cards instead of the table {since=0.13.5}

- Every card shows the title and, below it, up to four properties as small chips – status, due date, person and the like.
- Flowplan picks them itself, in this order: status or select, date, person, checkbox, tags. Properties the view hides, or that have no value in any record, are left out.
- To choose them yourself: **View and properties** → **Display** → **Show on phones**. Turn off **Choose automatically** and tick up to four properties. The choice belongs to the view and applies to everyone.
- The table symbol in the tools row shows the real table, **Cards** goes back. Flowplan remembers this per view on this device.
- Linked databases in documents stay tables.
- Large databases load their cards bit by bit while you scroll, like the table.

## Views and tools {since=0.13.5}

- At the top the views are chips you swipe sideways. Below them **Search**, **Filter**, **Sort** and **Group** – each opens a sheet from the bottom of the screen. Further right in the same row: export, import and the database's tools.
- Active filters are chips below the bar; a chip's ✕ removes its filter.
- Scrolling down folds the bar away, scrolling up brings it back.

## Opening and paging through records {since=0.13.5}

- A tap on a card opens the record full screen. Its properties are large rows; a tap on one opens its editor as a sheet from the bottom (date, status, person, tags …). The content follows below.
- At the top it says where the record stands in the view, e.g. **3 of 24**. Swiping sideways, or the arrows next to it, opens the previous or next record – in the view's order and with its filters.
- Whoever may only read sees the values without an editor; locked pages and locked properties cannot be changed here either.

## Swiping cards {since=0.13.5}

- **To the right:** the record is done – its "Done" checkbox is ticked (or unticked when it already is). Without a checkbox the status moves on to the next option. **Undo** in the message takes it back.
- **To the left:** **Move**, **Duplicate** and **Delete** appear behind the card. **Undo** brings deleted records back.
- Only sideways swipes count: scrolling up or down never triggers anything. In the apps a short vibration confirms it.
- Without swiping, the card's **⋯** menu offers the same.

## Quick add {since=0.13.5}

- The round **+** button at the bottom right opens a small sheet: the title and the two or three most important properties, chosen as on the cards.
- **Save** adds the record and closes the sheet. **Save & next** empties it for the next record – handy for several in a row.
- When the view is filtered, the new record gets the filters' values so it stays in sight – like **New** in the table.

## Selecting several records {since=0.13.5}

- A long press on a card selects it; after that a tap selects or deselects further cards.
- A bar appears at the bottom: **Status**, **Person** and **Date** set a value for all selected records, **Move** takes them to another database, **Delete** moves them to the trash. The ✕ clears the selection.

## Folding groups {since=0.13.5}

- Grouped views show sections with the number of their records. A tap on the heading folds a section and opens it again.
- What you fold is remembered for you – on all your phones. The view's folded groups for everyone are left as they are.

More about views: [Views](/views). About the apps: [Apps for iPhone, iPad and Android](/mobile-apps).
