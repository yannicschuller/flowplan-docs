---
keywords: task, to-do, todo, checklist, check off, assign, due date, my tasks, recurring, repeat, reminder, remind me
---

# Tasks in documents

Tasks right in the text: tick them off, assign them to a person, give them a due date and one of five statuses as in Obsidian.

## Tasks with assignee and date

A task (`/todo` or `[]` + space) with a mention such as `@Anna` is assigned to Anna: she gets a notification and finds the task under **My tasks** in the sidebar. You set a date while the cursor is in the task, with the calendar button in the toolbar or through the text menu (select text or right-click → **Due date**). The date appears as a chip at the right of the line (highlighted today, red when overdue); a click on it changes the date or removes it with **Remove date**. A new task made with <kbd>Enter</kbd> starts without a date.

**My tasks** shows everything in one list, grouped by due date (Overdue, Today, Next 7 days, Later, No date): tasks from documents, journals and your page "Tasks", plus records from databases that have a status or a done checkbox. Records of databases without such a field (e.g. documents, contacts, reading lists) are not tasks and don't appear here. {since=0.9.8} Below, **From other workspaces** lists your tasks from your other workspaces, per workspace; clicking the page switches there. Ticking off and changing the date take effect right in the document, also for others who have it open. On the due date a reminder arrives in the morning; the number next to "My tasks" shows how many are due today or overdue.

**All workspaces:** If you belong to several workspaces, **All workspaces** (under **Filters**) shows the tasks and records of all of them in one list, grouped by due date. Each task carries a label with its workspace, the workspace chips narrow the list, and a click opens the task in its workspace. With **Board** instead of **List**, the due groups become columns; drag a card to another column or use **Move to …** (the way on phones): Today → today, Next 7 days → tomorrow, Later → in 8 days, No date → no date. Nothing can be dropped on **Overdue**. Records can only be moved if you may edit their database's due date. This device remembers it. {since=0.12.0}

**Moving in the list:** {since=0.13.2} In the **List** too, drag a task or a record with the mouse into another group – by the row or by the `⋮⋮` handle that shows on hover. Groups that are empty right now appear while you drag. The date follows the board's rules; nothing changes within a group (it is sorted by date), and **Overdue** and **Completed** take nothing. From the keyboard and on phones, use **Move to …** at the end of the row.

**A task's menu:** {since=0.13.2} Right-click a task in the list or on the board (++Shift+F10++ from the keyboard, a long press on phones): a task from a document offers the editor's [states](#task-status), a record its status options. Then **Move to …**, **Open**, and **Delete task** (with its subtasks) or **Move to trash** – both with **Undo**. With read-only access only **Open** is there.

**Search:** {since=0.13.2} **Search …** next to **Filters** narrows the list and the board to what has every word you type in its title or in the name of its page or database – ignoring case and accents. `/` jumps into the field, `Esc` clears it; on phones, the magnifying glass opens it.

**Already open?** {since=0.13.2} While you type in **Add a task …**, a list below shows up to five similar open tasks. A click or `↓` and `Enter` shows it in the list; `Enter` alone adds the new one.

**At the top** {since=0.12.1} there are only the field **Add a task …**, **Filters**, **Search …** and **List / Board**. **Filters (2)** shows how many filters are set. Filters that are set show as small chips below the row, such as "Due: Today ×" or "All workspaces ×"; a click on one removes it, **Reset** removes them all.

**Properties of records:** {since=0.13.0} Records from databases show below their title – in the list and on the board's cards – the properties their database's board shows on its cards, such as a type in its colour, tags or the linked project. With **Properties** next to **Filters** you choose per database which ones appear; **As on the board** goes back to the board's. Your choice applies only to you, on all your devices. Formulas, rollups, files and checklists don't show here.

**Tasks without @name:** A task without a person appears under **My tasks** when it is in a day of your journal, on your page **Tasks** or – with a date – in a page you created. The switch **Also unassigned tasks from my pages** under **Filters** adds all open tasks without a person from your pages, also without a date. It is off at first and applies to you on all your devices. {since=0.11.5}

**Tasks of your own, without a document:** At the top of **My tasks** there is the field **Add a task …** – type, press <kbd>Enter</kbd>, done. The task goes to your own page **Tasks**, which Flowplan creates the first time in your private space of the workspace. The quick capture shorthand works here too: "Pay taxes tomorrow" or "Call the dentist Friday" set the date. `@name` gives the task only to someone who can open the page – your page is private, so otherwise the name stays in the text and a note says why; write tasks for others in a document you both can see. It is a normal page: find it in the sidebar, rename or move it. Guests and members with read-only access do not see the field.

**Where new tasks go:** The button at the end of the field **Add a task …** (it shows the target, **Tasks** at first) chooses where new tasks go – your page **Tasks** or a task database you may add records to that counts for My tasks (a status or a done checkbox). The task then becomes a record, mapped as in **Move tasks to a database …**: the text becomes the title, the shorthand's date the due date, `@name` the person property (only for someone who can open the database), plus `#tag` and `!priority`. Without `@name` you are the person and the status gets the first open value. If the database is in the trash, you may no longer add records to it, or it no longer has a status, the task goes to your page **Tasks** and a note below the field says why. The choice is per workspace, only for you, and also applies to quick capture and the apps' widgets. {since=0.11.5}

**Into today's journal day:** {since=0.12.5} The same button also lists the journals you may write in – as **Journal · today**. Each new task then goes into today's day of that journal, in your time zone. A missing day is made as when you open the journal. The task gets the date from its text ("tomorrow"), else today, and shows in **My tasks** at once. If the journal is behind a PIN you haven't entered in this session, read-only, in the trash or in an encrypted space, the task goes to your page **Tasks** and a note says why – the choice stays.

**Filters** {since=0.9.8}: under **Filters** you find

- **Source:** All, Documents or Databases.
- **Person:** **Assigned to me** shows tasks given to you with @, your own, those from your journals (even without @name and without a date) and records that list you in a person property. **All** adds every record you can see. **My own** shows only your page "Tasks".
- **Due:** Any date, Overdue, Today, Next 7 days, With a date or No date. "Today" and "Next 7 days" also include everything overdue.
- **Show completed.**

Flowplan remembers the filters on this device. The database picker, search and **Save as view** sit there under **Databases only:** and apply only to records; saved views show as chips above the list. You can tick records off right in the list. {since=0.9.8} **Open the page "Tasks"** (under **Filters**) takes you there.

**New tasks:** When someone gives you a task, a blue number appears next to "My tasks" in the sidebar (on a phone on **Navigation**) until you open My tasks; there the new tasks carry a small **New** while that view is open. The light number next to it still counts what is due today or overdue.

**A chime when ticking off:** {since=0.13.5} Ticking off a task in **My tasks** or the start page's widget bounces the box and plays a quiet chime – not when unticking, nor in documents or databases. Turn it off with **Sound when ticking off tasks** under **Settings → Notifications → Sound**; the bounce follows **Animations** and the system's reduced motion.

**Fold groups:** {since=0.13.5} Click a group's heading (such as **Overdue** or **No date**) to fold it and again to unfold it; its count stays visible. Flowplan remembers this for you on all devices.

**Edit titles:** {since=0.13.5} Double-click a title to edit it – `Enter` saves, `Esc` cancels. On phones: **Edit title** in the task's menu. A task changes its line in the document, a record its title – only where you may edit.

**Move to another page:** {since=0.13.5} A click or right click on a task's page – or **Move to page …** in its menu – moves it with status, date, person and subtasks to another document or task database; records become a task in a document. **Undo** brings it back.

**Several at once:** {since=0.13.5} ++Ctrl/⌘++-click selects tasks, ++Shift++-click a range; on phones use **Select** in a task's menu. The bar below sets the due date, ticks off, moves or deletes them all; dragging one moves all. Locked ones are skipped; **Undo** reverts it all.

## Task status

A task has one of five statuses, as in Obsidian: **Open** `[ ]`, **In progress** `[/]` (a half-filled box), **Done** `[x]`, **Cancelled** `[-]` (a grey box with ×, struck through) and **Deferred** `[>]` (a box with →).

- Clicking the box ticks the task off or opens it again, as before; a task **in progress** is done with one click.
- **Right-click** the box (on tablets and phones: **long-press** it) to open a small menu with all five statuses.
- ++⌘/Ctrl L++ turns the line with the cursor into a task; on a task it changes the status: open → in progress → done → open. Cancelled and deferred tasks become open again. With several lines selected, all of them get the next status of the first one. In a bulleted or numbered list only that line becomes a task; the list is split there.
- **Reset a whole checklist** {since=0.9.8}: in a task's [block menu](/blocks#block-menu) (the `⋮⋮` handle; on a phone tap the task first), **Mark all as open** sets every task of that list, subtasks included, back to **Open** – handy for reusable packing lists. **Check all** marks them all done; cancelled ones stay cancelled. One undo restores it. With [several blocks selected](/blocks#selecting-several-blocks) (on touch devices via **Select several**) it applies only to the chosen tasks; on a computer both entries are also in a checklist's right-click menu.
- **In progress** and **Deferred** count as open: they are listed under **My tasks** (with their status) and in the app's widgets, get the reminder on their due date and move on to the next day in a journal. **Cancelled** counts as closed but not as done: the task leaves "My tasks", does not move to the next day and is not listed among the completed tasks in the journal review.
- Ticking off a task in progress under **My tasks** or in a widget makes it done.
- Older app and desktop versions show the statuses as ticked (done, cancelled) or open (all others).

## Recurring tasks {since=0.13.0}

A task can repeat: click its date chip (or the calendar button in the toolbar) and choose under **🔁** **Daily**, **Every weekday (Mon–Fri)**, **Weekly**, **Monthly** or **Yearly**. **every** sets the step (every 2 weeks, every 3 days); a weekly rule takes the days (Mo, Tu …), a monthly one the day of its date or **on the last day** (31 January → 28/29 February → 31 March). A task without a date gets its first day. The chip then shows 🔁, its tooltip the rule.

When you tick a recurring task off, it stays done and the next one appears right after it – the same text and subtasks, open, with the next due date. The rule moves on to the new task, so unticking and ticking the old one again adds nothing. Normally the next date counts from the due date (a weekly task due Monday and done on Wednesday follows next Monday); with **Count from completion** it counts from the day you ticked it off (watering plants every 3 days). One undo takes both back. The same applies under **My tasks**, in a widget or from a notification; **My tasks** shows the new one at once, with a small 🔁. Cancelling a recurring task makes no next one.

**When adding a task** under **My tasks**, the rule can be part of the text: "Take out the bins every monday", "Rent monthly on the last day", "Report every 2 weeks on friday", "Water plants every 3 days when done", "Stand-up every weekday" – in German and French too ("jeden Montag", "werktags", "chaque lundi"). The words leave the text; without a date the task is due on the rule's first day. Into a task database the record gets its [repeat](/databases#repeating-tasks) instead (records always count from their date).

In Markdown a rule is written as in Obsidian Tasks, before the date: `- [ ] Bins 🔁 every week on Monday 📅 2026-12-07`; importing such a line keeps it.

## Reminders for pages {since=0.13.0}

**⋯ → Remind me …** in a page's menu (for a record: in its **⋯** menu or the right-click menu in the table) reminds you of the page at a time you choose: **In 1 hour**, **Tomorrow, 9:00**, **Next Monday, 9:00** or **Custom …** with date and time, in your device's time zone. An optional note shows in the reminder. At that minute you get a notification of the kind **Page reminders** – in the inbox, as push and by e-mail as set under [notifications](/notifications); a click opens the page.

Reminders are only yours: nobody else sees them, and they are not in the page's activity. **My reminders** at the top of **My tasks** lists your open ones, soonest first – change the time or note, open the page or delete one. Anyone who can read a page may set reminders on it. If you can no longer read it at that time, or the page is in the trash, the reminder lapses unseen; reminders of [archived pages](/archive-and-upkeep) still arrive. Deleting the page for good removes them.

**A task's reminder:** {since=0.13.5} The bell at the end of a row in **My tasks** (on phones in the task's menu) reminds you at the due time, 10 min, 1 hour or 1 day before, or at a time of your own; without a time, 9:00 counts. In **Add a task …** a single `!` reminds at the due time (`Meeting tomorrow 9:00 !`), `!30m`, `!1h` or `!1d` that long before.

## Moving tasks to a database {since=0.11.1}

When a document gets crowded with tasks, move them into a task database: **⋯** → **Move tasks to a database …** (only for documents with tasks that you may edit). Choose a database you may add records to and map the fields:

- The task's text becomes the title, further paragraphs below it the record's content.
- **Done** goes into a status (you pick the option for done and for open tasks) or a checkbox. Cancelled tasks count as done, "In progress" and "Deferred" as open.
- The due date goes into a date property, the mentioned person into a person property. The database's default values apply to everything else.
- Sub-tasks become records of their own – linked to their parent task if the database has a property for parent records.

In the document, Flowplan replaces each task with a link to its record; you can remove them instead or keep them unchanged. **Undo** in the message brings the tasks back and moves the new records to the trash. This is not available in encrypted spaces, because the server cannot read their content.
