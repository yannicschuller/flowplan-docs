---
keywords: mcp, markdown, directives, mention, status badge, link card, columns, embed, table of contents, whiteboard, mermaid, json canvas, obsidian canvas
---

# MCP: blocks and whiteboards

How an AI assistant connected over [MCP](/mcp) writes and reads Flowplan's own blocks in Markdown, and how it builds whiteboards.

Plain Markdown covers headings, lists, tasks, tables, callouts, toggles, tabs, code and formulas. For the blocks that make Flowplan more than a plain wiki – mentions, status badges, link cards, columns, embedded pages – MCP uses a small extension in the common **directive syntax** (the one `remark-directive` and other Markdown tools know). Raw HTML still stays text. {since=0.13.3}

## Write and read blocks {since=0.13.3}

`read_page` and `get_record` write these blocks as directives, and `create_page`, `append_to_page`, `update_page`, `create_record` and `update_record` read them back. So an assistant that reads a page, changes one section and writes it back with `update_page` and `section` keeps every block – nothing turns into plain text on the way.

### Inline

| Directive | Block |
| --- | --- |
| `:mention[Ana]{user=<person ID>}` | A person [mention](/links-and-mentions#page-links-and-mentions); the person is notified |
| `:mention[Roadmap]{page=<page ID>}` | A page as a [chip](/links-and-mentions#page-links-and-mentions) – the same as a link `[Roadmap](…/#page=<ID>)` |
| `:mention[2026-12-05]{date=2026-12-05}` | The journal day of that date, like **@today** |
| `:date[2026-12-05]`, `:date[2026-12-05T14:00+01:00]{zone=Europe/Berlin}` | A [date](/links-and-mentions#dates-and-times) as a chip, with a time and its time zone {since=0.14.0} |
| `:badge[Done]{color=green}` | A status badge: `gray`, `blue`, `green`, `red`, `yellow`, `orange`, `purple`, `pink` or `teal` |
| `:spoiler[the answer]` | Spoiler text; Markdown inside works (`:spoiler[**bold**]`) |

### On a line of their own

| Directive | Block |
| --- | --- |
| `::linkcard[Title]{url="https://…" description="…"}` | A link card (https only) |
| `::embed[Page]{page=<ID> heading="Section"}` | A [live embed](/links-and-mentions#embedding-pages) of a page or one section |
| `![[Page#Section]]` | The same by title, as in Obsidian |
| `::toc{depth=3}` | Table of contents down to heading level 1–4 |
| `::subpages{depth=1 sort=tree}` | The sub-page list (`depth` 1–3, `sort` `tree`, `title` or `updated`) |
| `::recent{scope=space limit=10}` | Recently updated pages (`scope` `space` or `workspace`) |

Columns are a container: two or three `:::column` blocks inside `::::columns`, each closed by a line of its own colons. `width` is the share in percent (20–80):

```markdown
::::columns
:::column{width=40}
## Left
Text and lists as usual.
:::
:::column
## Right
:::
::::
```

Attributes are `name=value`; values with spaces go in double quotes. A label in square brackets is Markdown text (`\]` for a bracket). Only the names above are directives – other text like `10:30` or `:smile:` stays as it is, and `\::toc` writes `::toc` as text.

### Placeholders

Synced blocks, query blocks and linked databases can't be written in Markdown yet. `read_page` gives a placeholder for each, such as `::query{keep=3aa461d6a1e6}` or `::database[Tasks]{keep=…}`. Written back unchanged into the same page, it keeps its block exactly as it was; moved within the page is fine too. A placeholder that doesn't match a block of the page is refused – new blocks of these kinds are created in Flowplan.

### Rights and safety

- **Mentions** only of active members of the workspace who may open the page – guests mention nobody but themselves, as in the editor. The label is the person's name; a label read with the page stays as it was.
- **Pages** are mentioned and embedded only when you may read them, in the same workspace. An embed shows its content to each reader with their own rights.
- **Journal days**: today's entry is created if it is missing (as with **@today**); other days must exist.
- **Link cards** keep their picture only if the page already had that card with it: an assistant can't add outside pictures that load when someone opens the page (see [No remote images](/mcp#security-notes)).
- Everything then goes through the same cleaning as the editor and is saved like an edit: versions, mentions, notifications and webhooks work as usual.

The **Markdown download** keeps its readable form (`@Name`, **\[Done\]**, `![[Page#Section]]`); only MCP uses the directives.

## Whiteboards {since=0.13.3}

`create_page` with `kind: "whiteboard"` takes a first content:

- `mermaid`: a Mermaid diagram (flowchart, sequence, class, ER, state diagram, mind map) or PlantUML – laid out as editable shapes and connectors, like **Insert diagram** on the board ([Diagrams](/whiteboard-diagrams)).
- `canvas`: a JSON Canvas (an Obsidian `.canvas` file, as text or object) – text nodes become sticky notes, links link cards, groups frames, edges connectors, and files cards of the page with that title, as in the [Obsidian import](/import-export-versions).

If the diagram or canvas can't be read, no page is created.

| Tool | What it does | Token |
| --- | --- | --- |
| `read_whiteboard` | The board's elements with ID, type, position, size, text, colours, shape, connections, link cards, page cards and the frame each lies in | Read |
| `add_whiteboard_items` | Adds sticky notes, text, shapes, connectors, frames and link cards – or a Mermaid diagram or canvas next to the content | Write |
| `update_whiteboard_items` | Changes text, position, size, colours, shape, connections and arrows of elements by ID | Write |
| `remove_whiteboard_items` | Removes elements by ID, with the connectors attached to them | Write |

Each element of `add_whiteboard_items` has a `type` (`sticky`, `text`, `shape`, `connector`, `frame`, `linkcard`) and optionally `x`, `y`, `w`, `h` in board pixels, `text`, `color` (named or `#rrggbb`), `stroke`, `textColor`, `fontSize` and `shape` (`rectangle`, `ellipse`, `diamond` …). A connector's `from` and `to` name an element ID, the `ref` of an element of the same call or a point `{x, y}`; `arrow` is `end`, `start`, `both` or `none`. Elements without a position go next to the existing content.

Every change is saved like an edit on the board: open boards show it at once, versions are kept, mentions notify, locked elements stay as they are, and a board holds at most 5,000 elements. Locked boards, boards in [encrypted spaces](/encrypted-spaces) and read tokens are refused.
