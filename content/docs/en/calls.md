---
keywords: call, calls, video call, phone, huddle, channel, direct message, ring, accept, decline, do not disturb, meeting, share screen, screen sharing, microphone, camera, mute, raise hand, reactions, blur background, background blur, pointer, WebRTC, peer to peer, STUN, TURN, coturn, media server, LiveKit, recording, record, consent, transcript, summary, breakout rooms, webinar, stage, questions, Q&A, moderate, mute everyone
---

# Calls

Talk with audio, video and a shared screen right on a page or a whiteboard, in a channel or a direct message – from browser to browser, or with a [media server](/media-server) in large groups too, with recording, breakout rooms and webinars.

## Switching calls on {since=0.14.0}

Calls are a building block of their own and start switched off in every workspace. The owners switch them on under **Settings → Workspace → Features → Calls** ([Workspace features](/workspace-appearance#workspace-features)). Admins can switch them off for the whole instance ([Features of this instance](/instance-features)); the server then refuses every join as well. Whoever hides calls just for themselves sees no button for them.

## Starting a call {since=0.14.0}

- **Start:** the header of a page or whiteboard has the phone icon **Start a call**. Whoever may comment on the page can start one: editors and owners, and members with read access while comments are on.
- **Join:** whoever opens the page while a call is running sees **Call running · 3** – one click and you are in. Point at it to see the names.
- **Work beside it:** the call docks to the right of the page, and the page stays fully usable. On whiteboards the facilitation tools work as always – **Follow me**, voting, the timer and private mode ([Working together on whiteboards](/whiteboard-collaboration)).
- **As a small bar:** × or ++Esc++ turn the call into a small bar at the bottom right; the call goes on, also while you open other pages or the column is needed for a record or a PDF. **Open** brings it back, **To the page** goes to the call's page.
- **Muted at first:** you join with microphone and camera off and switch them on when you want to speak. The browser asks for permission the first time.
- **One place per person:** join in a second tab and the first one leaves the call.
- **In the chat:** channels and direct messages have their own call ([below](#calls-in-the-chat)).

## Calls in the chat {since=0.14.0}

With [Chat](/chat) on as well, the phone **Start a call** is also in the header of a channel and a direct message. Whoever may read the conversation takes part; whoever may write there starts and speaks.

- **Direct message:** the call starts at once and rings for everyone else in the conversation.
- **Channel:** Flowplan first asks for an announcement (optional). Nothing rings in the channel – everyone just sees that a call is running. The people you mention with **@** in the announcement are rung; **@channel** rings nobody.
- **Announcement:** the start shows as a message “started a call” in the conversation, and **Call running · 2** with **Join** sits above the messages while it runs.
- **It rings:** “… is calling you” appears at the bottom with **Decline** and **Accept**, for half a minute, with your notification sound (a bell when it is off). **Accept** opens the conversation and joins. In the app the call arrives as a push.
- **Do not disturb:** with [do not disturb or quiet hours](/chat#presence-and-status) on, it rings without a sound and without a push.

## In the call {since=0.14.0}

| Button | What it does |
| --- | --- |
| **Unmute** / **Mute** | Switches your microphone on or off. The others see on your tile when you are muted. |
| **Camera on** / **Camera off** | Shows your camera. You see yourself mirrored, the others do not. |
| **Share screen** | Shares a screen, a window or a tab. Only one person shares at a time. |
| **Blur background** | Blurs what is behind you ([below](#blurring-the-background)). |
| **Raise hand** | Shows a hand on your tile until you lower it or someone lets you speak. |
| **React** | 👍 👏 ❤️ 😂 🎉 🤔 🙌 😮 – rises over the call for a few seconds. |
| **Chat in the call** | Messages to everyone in the call ([below](#chat-in-the-call)). |
| **Devices** | Choose microphone, camera and – where the browser can – speaker. The browser remembers the choice. |
| **Leave** | Leaves the call. When the last person leaves, the call is over. |

### Listening and getting the floor

Whoever may read the page but not comment – guests of the workspace, or everyone with read access while comments are off – joins **listening**: hearing, watching, reacting and raising their hand, but not speaking, showing their camera or writing. Whoever may comment sees raised hands at the top of the call and clicks **Let speak**; **Back to listening** takes it back. The server checks this with every message – not even a modified browser can send anything while listening.

### Pointing at a shared screen

A shared screen shows large above the tiles. Whoever may speak points at it with the mouse: everyone sees the pointer with a name. Hold the mouse button to mark a spot; the mark fades after a few seconds. The person sharing sees the pointers on their own picture too. Controlling someone else's computer is not possible, on purpose.

### Blurring the background

If the camera offers a blur of its own (such as the studio effects on Windows or macOS), Flowplan uses it. Otherwise the browser blurs the picture and keeps the middle – where you sit in front of the camera – sharp. Nothing is downloaded for it and no picture leaves the browser; this simple blur does not find the outline of your silhouette, though.

### Chat in the call

On pages and whiteboards, messages in the call go to everyone in the call right now. They are stored nowhere: whoever joins later does not see earlier messages, and with the call they are gone. Listeners read along and write once they may speak.

In the call of a channel or direct message the chat writes into the conversation: the messages stay there like any other, for everyone who may read the conversation. In encrypted spaces the call's chat stays ephemeral.

## Calls in the apps

- **iPhone, iPad and Android:** the [app](/mobile-apps#calls-in-the-app) runs calls itself – in the background with the screen locked, like a phone call, with picture in picture and Bluetooth; incoming calls ring also with the app closed.
- **Desktop app:** calls run in the window as in a browser. For **Share screen** the app asks which screen or window to show; incoming calls appear as a notification with **Accept** and **Decline** while the window is not in front ([Desktop app](/desktop-app#calls-in-the-desktop-app)).

## How big a call can get {since=0.14.0}

Without a media server, every browser sends its picture to every other one. So that everyone stays connected, the call adapts to its size:

| People | Picture |
| --- | --- |
| 1 to 3 | Video in full quality (up to 720p) |
| 4 to 6 | Smaller video (up to 360p, 15 frames per second) |
| 7 to 12 | Audio only – cameras and the shared screen go off |

A call holds at most 12 people. A [media server](/media-server) carries larger calls with video; from 7 people on, admins see a hint about it.

## With a media server {since=0.14.0}

When the instance has a [media server](/media-server) (LiveKit), every browser sends its picture only once, to the media server, which passes it on. The call itself stays the same – the same buttons, the same rights – but:

- **Size:** up to 100 people (the administrators can change that), video at any size. Many people are spread over pages of tiles (**‹** and **›**); whoever is speaking shows large above them. Your browser receives only the cameras it shows right now – so the call stays smooth even with little bandwidth.
- **More tools:** **⋯** holds recording, moderating, breakout rooms and webinar. What needs a media server is greyed out without one, with a hint for the administrators.

### Moderating

Whoever started a call moderates it – on a page, everyone with edit rights does as well. Under **⋯ → Moderate**:

- **Mute everyone:** switches every microphone off. Everyone can switch theirs on again.
- **Lower all hands.**
- **Remove** (next to a name): the person is out at once and cannot join this call again while it runs.

### Recording

Under **⋯ → Record**, whoever moderates the call (started it, organises the meeting or may edit the page) {since=0.14.0} chooses **Video and audio (MP4)** or **Audio only** and optionally **With transcript and summary**, then **Ask everyone to agree**.

- **Everyone must agree:** everyone in the call sees the request with **Agree** and **Decline**. Recording starts only when all have agreed. If someone declines, or not everyone answers within two minutes, nothing is recorded – nobody learns who declined.
- **Whoever comes later** sees before joining that the call is being recorded, and joins only with **Agree and join**.
- **Guests** of a [guest link](/scheduled-meetings#guest-links-and-the-waiting-room) are asked on their guest page like members and join a recorded call only by agreeing; declining stays anonymous. {since=0.14.0}
- **Visible:** while recording, **Recording** shows in the call and in the small bar. Anyone in the call can **Stop recording**.
- **Where it goes:** the recording becomes a file of the call's page – with its rights, in the instance's storage. In a channel's or direct message's call it is posted as a message in the conversation. After the instance's retention time (30 days by default) it is deleted.
- **Transcript and summary:** with a transcript, a page **Call – … – date** appears below the page, with the AI's summary, a link to the recording and the transcript with time stamps (in a conversation, as a Markdown file). This needs speech recognition on the instance and the AI switched on in the workspace; the summary runs through the instance's AI with your AI rights.
- **Not recorded** in end-to-end encrypted spaces – the server would store what it must not read.

### Breakout rooms

Under **⋯ → Breakout rooms**, a moderator splits everyone into several rooms: the number of rooms, optionally a time in minutes and a task, then **Split evenly**. Moderators stay in the main room and can then move anyone into another room with the choice next to their name – themselves too, to look into a room.

- In each room, only the people of that room hear and see each other; chat, reactions and pointers stay in the room too. At the top it says which room you are in, with the time left.
- **Message to all rooms** shows in every room.
- **Bring everyone back** – or the end of the time – brings everyone into the main room.

Breakout rooms work without a media server too: each room is then a small call from browser to browser, with the same limits.

### Webinar

For large audiences (about 100 people and more), a moderator switches under **⋯ → Webinar**: only the people on stage send video and audio – whoever started the call and whoever the moderators bring up. Everyone else watches and listens; the tiles show only the stage and, below, how many are in the audience.

- **Questions:** everyone asks in the **Questions** list and upvotes others with **↑**. Open questions with the most votes come first. Moderators mark them as answered or delete them; everyone deletes their own. The list goes with the call.
- **Chat in the call:** stays for everyone who may comment.
- **On stage:** moderators bring a raised hand up with **Bring on stage**; **Back to listening** takes it back.
- **Registration through a meeting's guest link**, **recording** and **transcript** work as above.

## Privacy and security {since=0.14.0}

- **Direct and encrypted:** sound, picture and screen go directly between the browsers, encrypted (DTLS-SRTP). The server sees none of it – not the chat of a page's call either, which it only passes on.
- **Hardly any data:** stored only while the call runs: who is in it, whether microphone, camera and screen are on, and raised hands. With the call it is deleted. Flowplan does not store IP addresses.
- **Rights at every step:** when you join, with every message between the browsers and every 15 seconds, the server checks that you may still read the page (or the conversation). Whoever loses the right is out of the call within 15 seconds. Whoever closes the tab is out at once; when the connection breaks off, after about a minute.
- **What the browsers learn about each other:** for the direct connection the browsers exchange their network addresses – as in any browser-to-browser call. When the connection goes through a TURN server, the others only see its address.
- **Google's STUN server:** without the instance's own STUN or TURN server, the browsers find each other through Google's STUN server, which sees your IP address – the call says so under **Devices**. {since=0.14.0}
- **Flowplan only:** only Flowplan itself may ask for camera, microphone and screen sharing, never an embedded video or a block extension.
- **With a media server:** sound and picture go encrypted to the instance's media server, which passes them on; it stores nothing itself. Flowplan grants access with a key that is valid for five minutes to connect and allows only what your right in the call allows – a listener cannot send anything. Only a recording everyone agreed to is stored, and a webinar's questions while it runs. {since=0.14.0}

## For admins: STUN and TURN {since=0.14.0}

> [!ADMIN]
> To find each other, two browsers ask a STUN server for their public address. Without further settings that is `stun:stun.l.google.com:19302`. That is enough behind most routers. Behind strict firewalls (some company and hotel networks) a direct connection does not come about; then a **TURN server** relays the encrypted data. Without TURN the call shows "No connection to …" with the hint that the administrators can set up a TURN server. Flowplan counts such failures per day (only the number); without TURN, the [monitoring](/monitoring) then recommends setting one up. Flowplan itself never relays sound or picture.
>
> Google's STUN server sees the participants' IP addresses: then the calls settings show a hint, and the [monitoring](/monitoring) recommends your own TURN/STUN (Compose profile `calls`) or `STUN_URLS=none`. {since=0.14.0}

With Docker Compose, Flowplan brings coturn in the profile `calls`:

::: steps

1. Create a secret and write it, with the server's address, into `.env`:

   ```bash
   TURN_SECRET=$(openssl rand -hex 32)
   TURN_URLS=turn:turn.example.org:3478?transport=udp,turn:turn.example.org:3478?transport=tcp
   ```

2. Open 3478 (UDP and TCP) and the relay ports 49160–49200/UDP in the firewall.
3. Start it:

   ```bash
   docker compose --profile calls up -d
   ```

:::

Flowplan never hands out the secret: everyone gets credentials when joining that expire after 12 hours (`TURN_TTL`), in coturn's REST format. The username contains no account, so coturn's log does not learn who is calling. coturn runs in the host's network and never relays to private addresses (`denied-peer-ip` for 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 127.0.0.0/8, 100.64.0.0/10, 169.254.0.0/16 and the private IPv6 networks) – so nothing in the server's network can be reached through it. Your own TURN server instead of the profile works the same way – with `use-auth-secret` and the same `static-auth-secret`.

| Variable | Default | Meaning |
| --- | --- | --- |
| `TURN_URLS` | *empty* | Addresses of the TURN server, comma-separated, e.g. `turn:turn.example.org:3478?transport=udp,turn:turn.example.org:3478?transport=tcp` (also `turns:`). Only together with `TURN_SECRET`; without it, calls stay with STUN. |
| `TURN_SECRET` | *empty* | coturn's `static-auth-secret`, e.g. from `openssl rand -hex 32`. |
| `TURN_TTL` | `43200` | How long the credentials hold, in seconds (600 to 172800). |
| `STUN_URLS` | *empty* | STUN servers, comma-separated. Empty: the TURN server's address when one is set, else `stun:stun.l.google.com:19302`. `none` switches STUN off – then only browsers in the same network connect. |
| `TURN_EXTERNAL_IP` | *empty* | Only for the Compose profile `calls`: the public address browsers reach coturn on when the host is behind NAT (coturn's `external-ip`). |
| `TURN_REALM` | `flowplan` | Only for the Compose profile `calls`: coturn's `realm`. |
