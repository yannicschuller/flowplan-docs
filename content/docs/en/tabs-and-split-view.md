---
keywords: tabs, split view, side by side, stacked, horizontal split, top and bottom, history, middle mouse button, open centred, open beside, open full, peek
---

# Tabs and split view

Keep several pages open: in tabs above the page, in two views side by side or stacked and in a window in the middle.

## Tabs {since=0.9.6}

On computers and tablets you open pages in **tabs**, as in a code editor. <kbd>⌘</kbd>-click (Windows/Linux: <kbd>Ctrl</kbd>-click) or the middle mouse button on a page in the page tree, under favourites, on a page link, or on Home, Inbox or My tasks opens a new tab, in the quick search ++⌘ Enter++; if the place is already open in a tab, you switch to it. A plain click opens the page in the active tab. From two tabs on, the tab bar appears above the page, with each page's icon and title. Only the tabs you can see count: when a narrow window (such as an iPad in portrait) hides the right view, a single tab on the left gets no tab bar. {since=0.9.7}

- **Reorder:** drag a tab, or press ++⌥ ⇧ ←++/++⌥ ⇧ →++ while a tab is focused.
- **Close:** **×**, the middle mouse button, ++⌥ W++, or <kbd>Delete</kbd> on the focused tab; in the desktop app also ++⌘ W++.
- **New tab** {since=0.11.3}: ++⌥ T++ (in the desktop app also ++⌘ T++) or **+** at the end of the tab bar opens the quick search; the page you pick opens in a new tab of the view you are working in. If it's already open, Flowplan switches to its tab. <kbd>Esc</kbd> cancels without creating a tab.
- **Pin** {since=0.11.3}: right-click a tab → **Pin tab**. Pinned tabs sit at the left, show only their icon and are protected from accidental closing: ++⌥ W++, ++⌘ W++, the middle mouse button and **Close other tabs** leave them. Close one with **Close tab** in its menu; **Unpin tab** makes it a normal tab again. A pinned tab keeps its page {since=0.11.5}: clicking a link in it, creating a sub-page with `/page`, opening a page from the search, the page tree or a record, or going back/forward opens the destination in a new tab right after the pinned tabs.
- **Tab groups** {since=0.11.3}: right-click a tab → **Add to new group** (type the name right away), **Add to group** or **Remove from group**. A group shows as a coloured label before its tabs; a click collapses or expands it (collapsed with the number of tabs; the active tab stays visible). Right-click the label: Rename (also <kbd>F2</kbd>), Colour, Collapse/Expand, Move group left/right, Ungroup, Close group. Dragging a tab between two tabs of a group puts it in; dragging it out takes it out. Groups belong to one view; pinned tabs are in no group.
- **Switch:** click, or ++⌘ ⌥ PageDown++/++⌘ ⌥ PageUp++; in the desktop app also ++⌃ Tab++ and ++⌘ 1++ … ++⌘ 9++. All shortcuts are listed under [Keyboard shortcuts](/keyboard-shortcuts#tabs).
- **Right-click a tab:** move it to the other view, open it there again, close the tab, close other tabs, stack the views or show them side by side {since=0.13.2}, close the view.
- **History:** every tab has its own history. The arrows at the top left and ++⌘ [++/++⌘ ]++ go through the history of the active tab in the view you are in; the browser's back and forward through the left view's. The address shows the active tab of the left view.
- **Remembered:** your device remembers the tabs and views per workspace and restores them after a reload; a new window on the start address takes them over, a link to a specific page starts with one tab. Pages moved to the trash or no longer readable for you are left out.
- Phones have no tabs – everything stays as before.

## Split view

Two views side by side – say notes on the left and the task database on the right – or stacked top and bottom {since=0.13.2}, each with its own [tabs](#tabs). A page opens in the other view with:

- **Open in split view** in the right-click menu of a page in the page tree,
- <kbd>⌘</kbd> <kbd>⇧</kbd>-click (Windows/Linux: <kbd>Ctrl</kbd> <kbd>⇧</kbd>-click) on a page in the page tree, under favourites or on a page link in the text {since=0.9.6},
- dragging a page from the page tree or a tab to the **right edge of the window** (a drop area appears there) – or to the **bottom edge** to open it below {since=0.13.2},
- ++⌘ ⌥ S++ or **Open a page beside it …** in the `…` menu: the quick search opens the chosen page on the right.

Each view has its own tab bar. You can drag tabs between the views; closing a view's last tab closes the view. The same page may be open in both views. Home, Inbox, My tasks, Settings and similar areas only show in the left view – on the right you get **Open in the left view** instead (when stacked, at the bottom: **Open in the top view**). {since=0.9.6} Documents can be edited in both halves; databases, whiteboards and dashboards work as usual.

Drag the **divider** between the halves with the mouse; with the keyboard, tab to it, then <kbd>←</kbd> / <kbd>→</kbd> – when stacked <kbd>↑</kbd> / <kbd>↓</kbd> {since=0.13.2} – (with <kbd>⇧</kbd> in large steps), <kbd>Home</kbd> / <kbd>End</kbd> for the smallest and largest first view, <kbd>Enter</kbd> or a double-click for half and half. The device remembers the split, separately for side by side and stacked. {since=0.13.2}

Dragging a page from the page tree into a document in the other half inserts a **link** to it there; selected text and blocks can be dragged between the two documents (they are copied).

The active page of the right view is part of the address (`?split=…`): reloading and bookmarks keep the split view. Windows up to 1024 pixels wide and phones do not have it – there, the same ways open the page as usual.

### Stacked {since=0.13.2}

Right-click a tab in either view → **Stack top and bottom**: the first view sits at the top, the second below it, both at full width – handy on wide, tall screens or for a long table above your notes. **Show side by side** in the same menu puts them next to each other again. With the keyboard, ++⇧ F10++ (or the context menu key) on a focused tab opens the same menu.

- Each view scrolls on its own; whiteboards and notebooks fit their height to the view.
- Stacking needs a window at least 600 pixels high. In a lower window the views sit side by side until there is room again – your choice stays.
- The device remembers the direction, also after a reload.

## Open in the middle {since=0.13.2}

To read or change something quickly and then go back to the page you are working on, open a page **in the middle**: it appears as a large window over the current page. Right-click a page in a sub-space's overview (wiki, cards or list) → **Open centred**; the same menu has **Open beside** (the split view) and **Open full**. The right-click menu of the page tree has **Open centred** too, and a database record's menu offers all three ways (beside means the [side peek](/databases)).

- Edit as usual – changes save as on the page itself.
- **Open full** (the arrows at the top right) goes to the page; **Open beside** moves it into the split view.
- <kbd>Esc</kbd>, **×** or a click beside the window closes it; the focus goes back to where you were.
- The address keeps it (`?center=…`), so a reload shows it again. A link you follow inside it opens full.
- On phones the window fills the screen.

**Settings → Appearance & language → Open pages** chooses how a plain click in overviews, database views and search results opens: **Full** (the default), **Centred** or **Beside**. With **Full**, records open as their view says; with **Centred** or **Beside** your choice applies to every database. The page tree in the sidebar always opens pages full, and <kbd>⌘</kbd>/<kbd>Ctrl</kbd>-click still opens a new tab. Your choice applies on all your devices.

> [!NOTE]
> <kbd>⌘</kbd>/<kbd>Ctrl</kbd>-click now opens a new tab instead of the split view; use <kbd>⌘</kbd> <kbd>⇧</kbd>-click for the split view. {since=0.9.6} A multiple selection in the page tree starts with <kbd>⇧</kbd>-click or the tick icon of the space; after that, <kbd>⌘</kbd>/<kbd>Ctrl</kbd>-click adds more pages too.
