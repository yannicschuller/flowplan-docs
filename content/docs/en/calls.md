---
keywords: call, calls, video call, phone, huddle, channel, direct message, ring, accept, decline, do not disturb, meeting, share screen, screen sharing, microphone, camera, mute, raise hand, reactions, blur background, background blur, virtual background, background image, noise suppression, RNNoise, share sound, tab audio, pointer, WebRTC, peer to peer, STUN, TURN, coturn, media server, LiveKit, recording, record, consent, transcript, summary, breakout rooms, webinar, stage, questions, Q&A, moderate, mute everyone, videocall, video conference, videoconferencing, conference call, Zoom, Teams, Google Meet, Jitsi, Slack huddle, guest link, guests without an account, voice room, voice channel, video clip, clip, video message, Loom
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
- **Check first, then join:** before you join, the column shows a short device check ([below](#before-you-join-the-device-check)). **Join right away** skips it. {since=0.14.0}
- **Muted at first:** unless you choose otherwise, you join with microphone and camera off and switch them on when you want to speak. The browser asks for permission the first time.
- **One place per person:** join in a second tab and the first one leaves the call.
- **In the chat:** channels and direct messages have their own call ([below](#calls-in-the-chat)).

## Before you join: the device check {since=0.14.0}

When you click **Join** or **Start a call** on a page, in the chat or in a meeting, the call opens with a short check first:

- **Camera:** switch **Without camera** to **With camera** to see your picture – the way you will appear in the call.
- **Microphone:** the level below the choice moves as soon as you speak. If it stays still, pick another microphone.
- **Speaker:** **Test sound** plays three short notes on the chosen speaker (the choice is there where the browser offers it).
- **How you join:** **Muted** or **With microphone**, **Without camera** or **With camera**. Change nothing and you join muted without camera, as before.

**Join** takes your choice along, and the browser remembers it for the next call on this device. **Join right away** joins at once – muted, without camera. Closing the column joins nothing. A call that rings you is accepted without the check. [Guests](/scheduled-meetings#guest-links-and-the-waiting-room) see the check on their start page too; for them the browser remembers nothing.

## Calls in the chat {since=0.14.0}

With [Chat](/chat) on as well, the phone **Start a call** is also in the header of a channel and a direct message. Whoever may read the conversation takes part; whoever may write there starts and speaks.

- **Direct message:** the call starts at once and rings for everyone else in the conversation.
- **Channel:** Flowplan first asks for an announcement (optional). Nothing rings in the channel – everyone just sees that a call is running. The people you mention with **@** in the announcement are rung; **@channel** rings nobody.
- **Announcement:** the start shows as a message “started a call” in the conversation, and **Call running · 2** with **Join** sits above the messages while it runs.
- **It rings:** “… is calling you” appears at the bottom with **Decline** and **Accept**, for half a minute, with your notification sound (a bell when it is off). **Accept** opens the conversation and joins. In the app the call arrives as a push.
- **Do not disturb:** with [do not disturb or quiet hours](/chat#presence-and-status) on, it rings without a sound and without a push.
- **Voice rooms:** a channel can be a [voice room](/chat#voice-rooms) – its call is always open. The phone next to it in the sidebar joins with one click, without ringing and without an announcement; who is in it shows under the channel. {since=0.14.0}

## In the call {since=0.14.0}

| Button | What it does |
| --- | --- |
| **Unmute** / **Mute** | Switches your microphone on or off. The others see on your tile when you are muted. |
| **Camera on** / **Camera off** | Shows your camera. You see yourself mirrored, the others do not. |
| **Share screen** | Shares a screen, a window or a tab – with its sound where the browser can. Up to three people share at once ([below](#sharing-a-screen-with-sound)). |
| **Blur background** | Blurs what is behind you or puts a picture behind you ([below](#blurring-the-background)). |
| **Raise hand** | Shows a hand on your tile until you lower it or someone lets you speak. |
| **React** | 👍 👏 ❤️ 😂 🎉 🤔 🙌 😮 – rises over the call for a few seconds. |
| **Chat in the call** | Messages to everyone in the call ([below](#chat-in-the-call)). |
| **Devices** | Choose microphone, camera and – where the browser can – speaker; also the background, the enhanced noise suppression and **Share sound**. The browser remembers the choice. |
| **Leave** | Leaves the call. When the last person leaves, the call is over. |

### Listening and getting the floor

Whoever may read the page but not comment – guests of the workspace, or everyone with read access while comments are off – joins **listening**: hearing, watching, reacting and raising their hand, but not speaking, showing their camera or writing. Whoever may comment sees raised hands at the top of the call and clicks **Let speak**; **Back to listening** takes it back. The server checks this with every message – not even a modified browser can send anything while listening.

### Pointing at a shared screen

A shared screen shows large above the tiles, several one below the other. Whoever may speak points at it with the mouse: everyone sees the pointer with a name. Hold the mouse button to mark a spot; the mark fades after a few seconds. The person sharing sees the pointers on their own picture too. Controlling someone else's computer is not possible, on purpose.

### Blurring the background

Under **Devices** → **Background** you choose **Off**, **Blur slightly** or **Blur strongly**, one of the pictures that come with Flowplan (Dawn, Forest, Sea, Studio, Night) or an **own picture**. {since=0.14.0} The **Blur background** button switches the effect you chose last on and off; the device remembers the choice.

- If the camera offers a blur of its own (such as the studio effects on Windows or macOS), Flowplan uses it for blurring.
- Otherwise a person detection (MediaPipe) in the browser finds where you are and blurs or replaces only the background – along the outline of your silhouette too. It is loaded only when you switch an effect on (once, about 4 MB, from your Flowplan instance, never from someone else's server) and runs on your device; no picture leaves the browser for it. On phones it works on a smaller picture to spare the battery. {since=0.14.0}
- If it cannot be loaded, Flowplan blurs more simply: the middle of the picture – where you sit in front of the camera – stays sharp, and a picture instead of the background is not possible then. The call tells you. {since=0.14.0}
- On iPhone and iPad too, in Safari as in the app, Flowplan blurs. Where a browser cannot process a camera picture at all, the call tells you that the others see your background as it is. {since=0.14.0}

Your **own picture** stays on this device (in the browser's storage) and is never uploaded – the others only see it as part of your camera picture. The bin next to it removes it again. {since=0.14.0}

### Noise suppression (enhanced) {since=0.14.0}

Browsers already suppress noise at the microphone. **Noise suppression (enhanced)** under **Devices** adds RNNoise, a small neural network that filters out typing, fans and street noise more strongly. It runs on your device, is loaded only when you switch it on (about 150 KB, from your instance) and works on what the others hear – browser to browser as with a media server. It is off by default: in a quiet room the browser's own is enough, and music sounds thinner with it. If it does not start, the browser's own stays on and the call tells you.

### Sharing a screen with sound {since=0.14.0}

With **Share sound** on under **Devices** (the default), Flowplan asks for the sound too when you share. Chrome and Edge share a tab's sound – "Share tab audio" in the picker – and on Windows and ChromeOS the whole screen's; Firefox and Safari share only the picture. The browser leaves the call's own sound out where it can. Below the shared screen it then says "… is sharing their screen with sound".

Up to **three people** share at once (in breakout rooms, per room); each shared screen shows large, with pointers of its own. When three are sharing, **Share screen** is greyed out.

### Chat in the call

On pages and whiteboards, messages in the call go to everyone in the call right now. They are stored nowhere: whoever joins later does not see earlier messages, and with the call they are gone. Listeners read along and write once they may speak.

In the call of a channel or direct message the chat writes into the conversation: the messages stay there like any other, for everyone who may read the conversation. In encrypted spaces the call's chat stays ephemeral.

## Video clips {since=0.14.0}

Not everything needs a call: a **clip** is a short video you record and others watch when they have time – in the chat's composer with **Record a clip** ([Video clips in the chat](/chat#video-clips)) or on a page with **/Clip**. Choose **Camera**, **Screen** or **Both** (your screen with your camera in the corner), record up to five minutes, watch the preview and **Record again** or use it.

- A clip is stored as a file of its page or conversation, with their rights, and counts towards your storage and the workspace's like any upload.
- The player plays it at 1×, 1.25×, 1.5× or 2×.
- **Transcript:** only with a local speech recognition – **Local (Whisper)** under the calls' transcription in the administration (`CALLS_WHISPER_URL`, or a `WHISPER_URL` without a key) and the AI switched on for the workspace. The transcript then follows in the background below the player, and the search finds the clip by its words. With **External service** or **Off** a clip gets no transcript and is sent nowhere; in [encrypted spaces](/encrypted-spaces) never.
- Chrome, Edge and Firefox record WebM, Safari MP4.

## Bringing in guests without an account {since=0.14.0}

With the **Guest links** block on, whoever moderates the call creates a link to copy or share under **⋯ → Guest link for this call** – on pages, whiteboards, in channels and direct messages. The rules of a [meeting's guest links](/scheduled-meetings#guest-links-and-the-waiting-room) apply: guests enter a name; at the top of the call a coloured banner **1 waiting in the waiting room** appears with **Admit** and **Refuse** per person and **Admit everyone**, plus a short notice with a soft sound – also while the call runs as the small bar (which shows **1 waiting**). The sound follows your notification sound and stays silent with do not disturb. {since=0.14.0} Guests speak and show their camera and screen and see nothing else of the workspace – except a page you pick under **Show to guests** through its [share link](/sharing). They agree to a recording like meeting guests. The link ends with the call; **Withdraw link** sends every guest out before that.

## On more than one device {since=0.14.0}

If you are already in a call and join it with the same account on another device or in another tab, Flowplan asks there: **You are already in this call on another device.**

- **Add this device:** both devices stay in the call. The added device comes in muted, without camera and without sound – so there is no echo when both are in the same room. It is handy for sharing a screen or for the whiteboard; switch its microphone and sound on there when you need them (**Sound on on this device**). The list shows you once, for example as "Yannic (2 devices)"; microphone, screen and a raised hand are per device.
- **Transfer here:** the call moves to the new device. The old one shows **Transferred to another device.** and offers **Bring it back here**.

Good to know:

- You can be in the same call with at most **3 devices**. Every device counts towards the call's maximum (12 without a media server); for the picture quality an added device counts only while it sends its microphone, camera or screen.
- Your rights are the same on all devices. A moderator who removes you takes you out of the call on all of them.
- If you hang up on the main device – or its connection drops – your most recently active added device takes over: you stay in the call, and the others see you neither leave nor join. Its microphone and sound stay as they were; the device asks **You're now in the call on this device – turn the sound on?**. Only when your last device hangs up do you leave the call. {since=0.14.0}
- When a call rings on several devices and you answer on one, it stops ringing on the others.

## Calls in the apps

- **iPhone, iPad and Android:** the [app](/mobile-apps#calls-in-the-app) runs calls itself – in the background with the screen locked, like a phone call, with picture in picture and Bluetooth; incoming calls ring also with the app closed and stop on all devices as soon as you answer or decline on one; screen sharing on iPhone and iPad too.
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

With a [media server](/media-server#in-the-call) calls grow larger and get moderation, recording, breakout rooms and a webinar mode; the details are there.

## Privacy and security {since=0.14.0}

- **Direct and encrypted:** sound, picture and screen go directly between the browsers, encrypted (DTLS-SRTP). The server sees none of it – not the chat of a page's call either, which it only passes on.
- **Hardly any data:** stored only while the call runs: who is in it, whether microphone, camera and screen are on, and raised hands. With the call it is deleted. Flowplan does not store IP addresses.
- **Rights at every step:** when you join, with every message between the browsers and every 15 seconds, the server checks that you may still read the page (or the conversation). Whoever loses the right is out of the call within 15 seconds. Whoever closes the tab is out at once; when the connection breaks off, after about a minute.
- **What the browsers learn about each other:** for the direct connection the browsers exchange their network addresses – as in any browser-to-browser call. When the connection goes through a TURN server, the others only see its address.
- **Effects on your device:** the person detection, the background pictures and the enhanced noise suppression run in the browser and come from your Flowplan instance. An own background picture stays on the device; Flowplan gets nothing of it. {since=0.14.0}
- **Google's STUN server:** without the instance's own STUN or TURN server, the browsers find each other through Google's STUN server, which sees your IP address – the call says so under **Devices**. Admins replace it with a server of their own or switch STUN off with `STUN_URLS=none` ([STUN and TURN](/media-server#for-admins-stun-and-turn)). {since=0.14.0}
- **Flowplan only:** only Flowplan itself may ask for camera, microphone and screen sharing, never an embedded video or a block extension.
- **With a media server:** sound and picture go encrypted to the instance's media server, which passes them on; it stores nothing itself. Flowplan grants access with a key that is valid for five minutes to connect and allows only what your right in the call allows – a listener cannot send anything. Only a recording everyone agreed to is stored, and a webinar's questions while it runs. {since=0.14.0}
