---
keywords: chat, channel, channels, direct message, DM, thread, mention, @channel, reaction, emoji, pinned, send later, remind me, read receipts, Teams, Slack
---

# Chat

Channels in spaces, direct messages and threads – with the space's permissions, no permission model of its own.

## Switching chat on {since=0.14.0}

Chat is an optional building block and starts switched off in every workspace. Owners switch it on under **Settings → Workspace → Features**. The sidebar then shows a **Chat** section.

- Only members of the workspace see the chat. Guests, people with a share link and page guests have no chat.
- Administrators choose under **Settings → Instance → Features** whether new workspaces start with chat on, and switch it on in all existing workspaces with **Switch on now**. Owners can switch it off again afterwards.

## Channels {since=0.14.0}

Every space has its **General** channel. Whoever may edit the space creates more channels: in the sidebar with **+ → New channel**, or on the **Chat** overview.

- **Public channels** can be read by everyone who may read the space. Whoever may comment may write – in Flowplan that is everyone who reads the space.
- **Private channels** are seen by their members only. Members add more people who may read the space; whoever may edit the space removes people. Everyone can leave a private channel.
- The gear in the channel's header renames it, changes its topic, archives or restores it. Deleting it – with all its messages – is for whoever manages the space. **General** can't be renamed, archived or deleted.

A channel opens like a page: in the main area, with ⌘/Ctrl+Shift-click in the split view, with the middle mouse button in a new tab.

## Direct messages {since=0.14.0}

**+ → New direct message** opens a conversation with up to eight other members of the workspace. With the same people you always land in the same conversation. Direct messages belong to the workspace you open them in.

## Writing {since=0.14.0}

The field understands Markdown like the editor: `**bold**`, `_italic_`, `` `code` ``, lists, quotes, code blocks and links. **Enter** sends, **Shift+Enter** starts a new line, ⌘/Ctrl+B and ⌘/Ctrl+I format the selection.

- **@** opens the list of the conversation's people; **@channel** reaches everyone who reads the channel.
- **#** links a page or a record. Whoever may not read the page sees "No access" instead of its title – a link never gives away the title of a page someone can't open.
- The paper clip attaches files from the media library. The file isn't copied: whoever may read the conversation sees it there.
- The clock next to **Send** sends the message later: pick a time up to a year ahead. Scheduled messages are listed above the field and can be taken back until then. They go out in your name, and only if you may still write there then.

A conversation's draft stays in the tab while you look elsewhere.

## Reading and unread {since=0.14.0}

Older messages load as you scroll up. On opening, a **New** line sits above the first unread message; what you saw down to the end counts as read. New messages, edits and reactions appear at once, without reloading.

The sidebar shows what waits for you per conversation: a number for mentions (in direct messages and channels set to **All messages** for every new message), a dot for new messages without a mention. With the **Chat** section folded, the total shows at its title.

## Working with messages {since=0.14.0}

Hovering a message, or reaching it with the keyboard, shows its tools: **React**, **Reply in thread** and **⋯**.

| In the **⋯** menu | What happens |
|---|---|
| **Edit** | Your own messages stay editable for good; they then show "(edited)". |
| **As a task** | A record in your capture database with the text and a link back to the message – without one, Flowplan asks for the database. |
| **As a page** | A document in the channel's space with the text and a link back. |
| **Remind me later** | In one hour, three hours, tomorrow or next Monday at 9:00 a reminder arrives in your inbox. |
| **Pin** | The message joins the pinned messages (the pin in the conversation's header). |
| **Copy link** | A link that opens exactly this message. |
| **Delete** | Your own messages; whoever manages the space deletes others' too. The place stays as "This message was deleted", the thread stays. |

What was made of a message shows as a link below it.

## Threads {since=0.14.0}

**Reply in thread** opens the thread beside the conversation, on a phone in its place. Replies show only there unless you tick **Also send to channel**. Whoever wrote in a thread is notified of new replies.

## Notifications {since=0.14.0}

Direct messages and mentions notify you; channels are quiet by default. The bell in a conversation's header sets it for you:

- **All messages** – every new message notifies you.
- **Mentions only** – the default for channels.
- **Muted** – nothing at all, not even mentions.

How notifications reach you (inbox, push, e-mail) is set as usual under [Notifications](/notifications). Chat messages come by push only by default, mentions also into the inbox.

## Read receipts {since=0.14.0}

In direct messages, **Seen** shows below your last message once the others have read it. The gear of a direct message switches **Read receipts** off – for all your direct messages and both ways: the others don't see what you read, and you don't see it of them either.

## Search {since=0.14.0}

The quick search (⌘/Ctrl+K) shows hits in chat messages as their own **Chat** group below the pages – with channel, person and time. A click jumps to the message. It finds only what you may read.

## Encrypted spaces {since=0.14.0}

In [end-to-end encrypted spaces](/encrypted-spaces) your browser encrypts messages and channel names with the space's key; the server only sees ciphertext. Unlock the space to read and write. There:

- no search, no tasks or pages made of messages, no access through MCP;
- no files from the media library and no channel topic;
- notifications only say "New message".

## Retention {since=0.14.0}

Owners set through the API (command `chat.retention`) how long the workspace keeps chat messages (default: for good). Older messages are deleted automatically, a thread only once its last reply is that old too. The workspace's archive export contains the readable channels, not the direct messages.
