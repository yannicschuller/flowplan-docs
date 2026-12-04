---
keywords: sub-space, sub-spaces, subspace, folder, space in a space, wiki, wiki home, overview page, pinned, own access, permissions, groups, department, handbook, cards, cover, icon, properties on cards
---

# Sub-spaces

Sub-spaces are folders inside a space: with their own pages, their own sub-spaces, an overview page and, if you like, their own access.

**Related:** [Pages and spaces](/pages-and-spaces) · [Workspaces and permissions](/workspaces-and-permissions)

## Create a sub-space {since=0.13.0}

At the end of every space in the sidebar there is **Add sub-space** – also at the end of every sub-space and on its overview page. Enter a name and choose who has access:

- **Like “Space”** (the default): everyone who sees the parent space, with the same permissions. Changes there apply here too.
- **Own access**: only you and whoever you add in the sub-space's settings.

Sub-spaces go at most three levels deep: space → sub-space → sub-space → sub-space. Anyone who may edit in the parent space can create one. Encrypted spaces have no sub-spaces.

In the sidebar a sub-space shows as a folder with the number of its pages, its pages and sub-spaces below it. A lock marks own access. The arrow expands and collapses the folder, a click on the name opens the overview page. When you open a page in a sub-space, its folders expand and the path at the top shows **Space / Sub-space / Page**.

Give a sub-space an icon or a colour under **⋯ → Edit space …** and it shows everywhere instead of the folder: in the sidebar, in the tab, at the top of its overview page and on the cards, in the list and on the wiki home of the space above. {since=0.13.2}

> [!TIP]
> A sub-space inside a sub-space opens as an overview page of its own when you click its name. To expand and collapse it like a folder, use the arrow in front of it in the sidebar – its pages and sub-spaces then show right below.

## Who sees what {since=0.13.0}

Under **⋯ → Edit space …** on the sub-space (or the gear on its overview page) you find **Who has access?**:

- **Like “Space”**: the sub-space follows the parent space. If that is private, so is the sub-space.
- **Own access**: only the sub-space's owner and the people and [groups](/workspaces-and-permissions#groups) in the list – each with **View** (read and comment) or **Edit**. This may be narrower than the space: someone who sees “Company” does not see “HR” because of that.

Sub-spaces inside inherit this again, or have their own. The permissions apply wherever pages appear: the sidebar, search, links and “Linked from”, mentions, embedded pages, exports and restore archives, the API and the MCP server, the trash. Someone who may not see a sub-space does not even learn its name – unless a single page in it was shared with them under **Share**.

The access is changed by whoever manages the sub-space: workspace owners and the owner of the sub-space or of a space above it. Switching back to “Like Space” or giving rights only works for someone who sees the sub-space themselves.

> [!NOTE]
> Moving a page into a sub-space with own access leaves it visible only to those with access; moving it out makes it visible to everyone who sees the destination. Moving needs edit rights in both – as between spaces.

## The overview page {since=0.13.0}

A click on a sub-space opens its overview. Choose how it looks in the settings under **Overview page**:

- **Wiki home** (the default): name and description at the top, then the **pinned** pages, under **Pages** every other page of the sub-space (with pinned pages the section is called **More pages**) {since=0.13.2}, under **Sub-spaces** the sub-spaces as cards with their first pages and “N pages →”, and on the right **Recently changed** (sub-spaces included). A recently changed page shows in both lists. {since=0.13.2}
- **Cards**: all pages and sub-spaces as cards, filtered by documents, folders or databases. A page with a cover shows it at the top of its card as a thumbnail. {since=0.13.2}
- **List**: a table with title, type, changed, created and sub-pages; click a column to sort.
- **Own page**: a page of the sub-space is the overview and opens directly.

**Wiki home**, **Cards** and **List** at the top of the overview switch the view; whoever may edit in the sub-space changes the overview for everyone this way. Pin pages with the pin in the list or under **Pages**.

## What the cards show {since=0.13.2}

In the **Cards** view, choose under **On the cards** what each card shows at a glance:

- **Tags**: the page’s [tags](/page-tags) as coloured chips (on by default).
- **Date**: **Recently changed** (the default), **Created** or **No date**.
- **Properties**: up to two of the pages’ [properties](/page-tags). A text property shows as a short description below the title (two lines at most), others – such as a date or a select – as a line with their name.

The choice applies to the sub-space and everyone who sees it; whoever may edit in the sub-space can change it. The cards only show values of pages you may read.

## Delete, restore, duplicate {since=0.13.0}

- **Delete sub-space** asks where the pages go: **Move to “Space”** (pages and sub-spaces stay and get its access; only for someone who sees the sub-space and may edit in the space) or **Into the trash too**.
- A space in the trash takes its sub-spaces along; **Restore** brings back everything that went with it. A sub-space whose space is in the trash only comes back with it.
- **Duplicate space** copies the sub-spaces you may see. Own access is not copied: the copy of a sub-space with own access is visible only to you at first.

> [!NOTE]
> In the API a sub-space is a space with `parent_id`: `space.create` with `parentId`, `space.move` moves it, `space.overview` changes the description, overview, pinned pages and, with `cards` {since=0.13.2}, what the cards show; `GET /api/space-cards` returns the values of the chosen properties. Tags and properties of a space do not apply in its sub-spaces – create them for the whole workspace when they are needed everywhere.
