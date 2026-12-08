---
keywords: Anruf, Anrufe, Videoanruf, Telefonieren, Huddle, Kanal, Direktnachricht, klingeln, annehmen, ablehnen, nicht stören, Besprechung, Bildschirm teilen, Bildschirmfreigabe, Mikrofon, Kamera, stummschalten, Hand heben, Reaktionen, Hintergrund weichzeichnen, Hintergrund unscharf, virtueller Hintergrund, Hintergrundbild, Rauschunterdrückung, RNNoise, Ton teilen, Tab-Audio, Zeiger, WebRTC, Peer-to-Peer, STUN, TURN, coturn, Medienserver, LiveKit, Aufzeichnung, aufzeichnen, Einwilligung, Transkript, Zusammenfassung, Breakout-Räume, Gruppenräume, Webinar, Bühne, Fragen, Q&A, moderieren, alle stummschalten, Videocall, Videokonferenz, Videotelefonie, Telefonkonferenz, Zoom, Teams, Google Meet, Jitsi, Slack Huddle, Gastlink, Gäste ohne Konto, Sprachraum, Sprachkanal, Video-Clip, Clip, Videonachricht, Loom
---

# Anrufe

Sprich mit Audio, Video und geteiltem Bildschirm direkt auf einer Seite oder einem Whiteboard, in einem Kanal oder einer Direktnachricht – von Browser zu Browser, oder mit einem [Medienserver](/media-server) auch in großer Runde, mit Aufzeichnung, Breakout-Räumen und Webinaren.

## Anrufe einschalten {since=0.14.0}

Anrufe sind ein eigener Baustein und in jedem Arbeitsbereich zunächst aus. Die Eigentümer schalten sie unter **Einstellungen → Arbeitsbereich → Funktionen → Anrufe** ein ([Funktionen des Arbeitsbereichs](/workspace-appearance#funktionen-des-arbeitsbereichs)). Admins können sie für die ganze Instanz abschalten ([Funktionen dieser Instanz](/instance-features)); dann lehnt der Server auch jeden Beitritt ab. Wer Anrufe nur für sich ausblendet, sieht keine Schaltfläche dafür.

## Einen Anruf starten {since=0.14.0}

- **Starten:** Im Kopf einer Seite oder eines Whiteboards steht das Telefonsymbol **Anruf starten**. Starten kann, wer die Seite kommentieren darf: Bearbeiter und Eigentümer, und Mitglieder mit Leserecht, solange Kommentare an sind.
- **Beitreten:** Wer die Seite öffnet, während ein Anruf läuft, sieht **Anruf läuft · 3** – ein Klick, und du bist dabei. Zeigst du darauf, stehen dort die Namen.
- **Daneben arbeiten:** Der Anruf dockt rechts neben der Seite an, die Seite bleibt ganz bedienbar. Auf Whiteboards funktioniert die Moderation wie immer – **Folge mir**, Abstimmung, Timer und privater Modus ([Whiteboards gemeinsam nutzen](/whiteboard-collaboration)).
- **Als kleine Leiste:** × oder ++Esc++ machen aus dem Anruf eine kleine Leiste unten rechts; der Anruf läuft weiter, auch wenn du andere Seiten öffnest oder die Spalte für einen Eintrag oder ein PDF gebraucht wird. **Öffnen** holt ihn zurück, **Zur Seite** springt zur Seite des Anrufs.
- **Erst prüfen, dann beitreten:** Vor dem Beitreten zeigt die Spalte einen kurzen Gerätetest ([unten](#vor-dem-beitreten-geraetetest)). **Direkt beitreten** überspringt ihn. {since=0.14.0}
- **Stumm hinein:** Ohne andere Wahl trittst du mit Mikrofon und Kamera aus bei und schaltest sie ein, wenn du sprechen willst. Der Browser fragt beim ersten Mal nach der Erlaubnis.
- **Ein Platz pro Person:** Trittst du in einem zweiten Tab bei, verlässt der erste den Anruf.
- **Im Chat:** Kanäle und Direktnachrichten haben ihren eigenen Anruf ([unten](#anrufe-im-chat)).

## Vor dem Beitreten: Gerätetest {since=0.14.0}

Klickst du auf einer Seite, im Chat oder in einem Meeting auf **Beitreten** oder **Anruf starten**, öffnet sich der Anruf erst mit einem kurzen Test:

- **Kamera:** Schaltest du **Ohne Kamera** auf **Mit Kamera**, siehst du dein Bild – so, wie du gleich im Anruf erscheinst.
- **Mikrofon:** Der Pegel unter der Auswahl schlägt aus, sobald du sprichst. Bleibt er still, wähl ein anderes Mikrofon.
- **Lautsprecher:** **Testton** spielt drei kurze Töne über den gewählten Lautsprecher (die Auswahl gibt es, wo der Browser sie kann).
- **Wie du beitrittst:** **Stumm** oder **Mit Mikrofon**, **Ohne Kamera** oder **Mit Kamera**. Ohne Änderung trittst du wie bisher stumm und ohne Kamera bei.

**Beitreten** nimmt deine Wahl mit, und der Browser merkt sie sich für den nächsten Anruf auf diesem Gerät. **Direkt beitreten** tritt sofort bei – stumm und ohne Kamera. Schließt du die Spalte, trittst du nicht bei. Einen Anruf, der klingelt, nimmst du ohne Test an. Auch [Gäste](/scheduled-meetings#gastlinks-und-warteraum) sehen den Test auf ihrer Startseite; bei ihnen merkt sich der Browser nichts.

## Anrufe im Chat {since=0.14.0}

Ist auch der [Chat](/chat) eingeschaltet, steht das Telefon **Anruf starten** auch im Kopf eines Kanals und einer Direktnachricht. Teilnehmen darf, wer die Unterhaltung lesen darf; starten und sprechen, wer dort schreiben darf.

- **Direktnachricht:** Der Anruf beginnt sofort und klingelt bei allen anderen der Unterhaltung.
- **Kanal:** Zuerst fragt Flowplan nach einer Ankündigung (freiwillig). Im Kanal klingelt es nicht – alle sehen nur, dass ein Anruf läuft. Wen du in der Ankündigung mit **@** erwähnst, bei dem klingelt es; **@channel** klingelt bei niemandem.
- **Ankündigung:** Der Start erscheint als Nachricht „hat einen Anruf gestartet“ in der Unterhaltung, und über den Nachrichten steht **Anruf läuft · 2** mit **Beitreten**, solange er läuft.
- **Es klingelt:** Unten erscheint „… ruft dich an“ mit **Ablehnen** und **Annehmen**, eine halbe Minute lang, mit deinem Benachrichtigungston (bei „Aus“ einer Glocke). **Annehmen** öffnet die Unterhaltung und tritt bei. In der App kommt der Anruf als Push.
- **Bitte nicht stören:** Hast du [„Bitte nicht stören“ oder eine Ruhezeit](/chat#anwesenheit-und-status) an, klingelt es ohne Ton und ohne Push.
- **Sprachräume:** Ein Kanal kann ein [Sprachraum](/chat#sprachraeume) sein – sein Anruf ist immer offen. Das Telefon daneben in der Seitenleiste tritt mit einem Klick bei, ohne Klingeln und ohne Ankündigung; wer drin ist, steht unter dem Kanal. {since=0.14.0}

## Im Anruf {since=0.14.0}

| Schaltfläche | Was sie tut |
| --- | --- |
| **Mikrofon an** / **Stummschalten** | Schaltet dein Mikrofon ein oder aus. Die anderen sehen an deiner Kachel, wenn du stumm bist. |
| **Kamera an** / **Kamera aus** | Zeigt dein Kamerabild. Du siehst dich gespiegelt, die anderen nicht. |
| **Bildschirm teilen** | Teilt einen Bildschirm, ein Fenster oder einen Tab – wo der Browser es kann, mit Ton. Bis zu drei Personen teilen gleichzeitig ([unten](#bildschirm-mit-ton-teilen)). |
| **Hintergrund weichzeichnen** | Zeichnet hinter dir weich oder legt ein Bild hinter dich ([unten](#hintergrund-weichzeichnen)). |
| **Hand heben** | Zeigt eine Hand an deiner Kachel, bis du sie senkst oder jemand dich sprechen lässt. |
| **Reagieren** | 👍 👏 ❤️ 😂 🎉 🤔 🙌 😮 – steigt für ein paar Sekunden über dem Anruf auf. |
| **Chat im Anruf** | Nachrichten an alle im Anruf ([unten](#chat-im-anruf)). |
| **Geräte** | Mikrofon, Kamera und – wo der Browser es kann – Lautsprecher wählen; dazu Hintergrund, verstärkte Rauschunterdrückung und **Ton teilen**. Die Wahl merkt sich der Browser. |
| **Auflegen** | Verlässt den Anruf. Geht die letzte Person, ist der Anruf zu Ende. |

### Zuhören und das Wort bekommen

Wer die Seite lesen, aber nicht kommentieren darf – Gäste des Arbeitsbereichs, oder alle mit Leserecht, solange Kommentare aus sind –, tritt **zuhörend** bei: hören, sehen, reagieren und die Hand heben, aber nicht sprechen, die Kamera zeigen oder schreiben. Wer kommentieren darf, sieht gehobene Hände oben im Anruf und klickt **Sprechen lassen**; **Wieder zuhören lassen** nimmt es zurück. Der Server prüft das bei jeder Nachricht – auch ein veränderter Browser kann als Zuhörer nichts senden.

### Auf einen geteilten Bildschirm zeigen

Ein geteilter Bildschirm erscheint groß über den Kacheln, mehrere untereinander. Wer sprechen darf, zeigt mit der Maus darauf: Alle sehen den Zeiger mit Namen. Mit gedrückter Maustaste markierst du eine Stelle; die Markierung verblasst nach ein paar Sekunden. Auch wer teilt, sieht die Zeiger auf seinem eigenen Bild. Fremde Rechner fernsteuern geht bewusst nicht.

### Hintergrund weichzeichnen

Unter **Geräte** → **Hintergrund** wählst du **Aus**, **Leicht** oder **Stark weichzeichnen**, eines der mitgelieferten Bilder (Morgenrot, Wald, Meer, Studio, Nacht) oder ein **eigenes Bild**. {since=0.14.0} Der Knopf **Hintergrund weichzeichnen** schaltet den zuletzt gewählten Effekt ein und aus; die Wahl merkt sich das Gerät.

- Bietet die Kamera selbst einen Weichzeichner an (etwa die Studio-Effekte unter Windows oder macOS), nutzt Flowplan ihn fürs Weichzeichnen.
- Sonst erkennt eine Personenerkennung (MediaPipe) im Browser, wo du bist, und zeichnet nur den Hintergrund weich oder ersetzt ihn – auch an den Rändern deiner Silhouette. Sie wird erst geladen, wenn du einen Effekt einschaltest (einmal rund 4 MB, von deiner Flowplan-Instanz, nie von einem fremden Server), und rechnet auf deinem Gerät; kein Bild verlässt dafür den Browser. Auf Handys rechnet sie mit kleinerem Bild, damit der Akku hält. {since=0.14.0}
- Lässt sie sich nicht laden, zeichnet Flowplan einfacher weich: Die Bildmitte – wo du vor der Kamera sitzt – bleibt scharf, ein Bild statt des Hintergrunds geht dann nicht. Der Anruf sagt dir das. {since=0.14.0}
- Auch auf iPhone und iPad, in Safari wie in der App, zeichnet Flowplan weich. Wo ein Browser ein Kamerabild gar nicht bearbeiten kann, sagt der Anruf, dass die anderen deinen Hintergrund so sehen, wie er ist. {since=0.14.0}

Dein **eigenes Bild** bleibt auf diesem Gerät (im Speicher des Browsers) und wird nie hochgeladen – die anderen sehen es nur als Teil deines Kamerabilds. Mit dem Papierkorb daneben entfernst du es wieder. {since=0.14.0}

### Rauschunterdrückung (verstärkt) {since=0.14.0}

Browser unterdrücken Rauschen am Mikrofon schon selbst. **Rauschunterdrückung (verstärkt)** unter **Geräte** schaltet zusätzlich RNNoise ein, ein kleines neuronales Netz, das Tippen, Lüfter und Straßenlärm stärker herausfiltert. Es rechnet auf deinem Gerät, wird erst beim Einschalten geladen (rund 150 KB, von deiner Instanz) und wirkt auf das, was die anderen hören – von Browser zu Browser wie mit Medienserver. Standardmäßig ist es aus: In ruhiger Umgebung reicht die des Browsers, und Musik klingt damit dünner. Startet es nicht, bleibt die des Browsers, und der Anruf sagt es dir.

### Bildschirm mit Ton teilen {since=0.14.0}

Ist unter **Geräte** **Ton teilen** an (so ist es voreingestellt), fragt Flowplan beim Teilen den Ton mit an. Chrome und Edge teilen den Ton eines Tabs – im Auswahlfenster unter „Tab-Audio teilen“ – und unter Windows und ChromeOS den des ganzen Bildschirms; Firefox und Safari teilen nur das Bild. Den Ton des Anrufs selbst lässt der Browser dabei weg, wo er das kann. Unter dem geteilten Bildschirm steht dann „… teilt den Bildschirm mit Ton“.

Bis zu **drei Personen** teilen gleichzeitig (in einem Breakout-Raum je Raum); jeder geteilte Bildschirm erscheint groß, mit eigenen Zeigern. Teilen schon drei, ist **Bildschirm teilen** ausgegraut.

### Chat im Anruf

Auf Seiten und Whiteboards gehen Nachrichten im Anruf an alle, die gerade im Anruf sind. Sie werden nirgends gespeichert: Wer später beitritt, sieht frühere Nachrichten nicht, und mit dem Anruf sind sie weg. Zuhörer lesen mit und schreiben, sobald sie sprechen dürfen.

Im Anruf eines Kanals oder einer Direktnachricht schreibt der Chat in die Unterhaltung: Die Nachrichten bleiben dort wie jede andere, für alle, die die Unterhaltung lesen dürfen. In verschlüsselten Bereichen bleibt der Chat des Anrufs flüchtig.

## Video-Clips {since=0.14.0}

Nicht alles braucht einen Anruf: Ein **Clip** ist ein kurzes Video, das du aufnimmst und die anderen ansehen, wenn sie Zeit haben – im Eingabefeld des Chats mit **Clip aufnehmen** ([Video-Clips im Chat](/chat#video-clips)) oder auf einer Seite mit **/Clip**. Wähle **Kamera**, **Bildschirm** oder **Beides** (dein Bildschirm mit deiner Kamera in der Ecke), nimm bis zu fünf Minuten auf, sieh dir die Vorschau an und wähle **Neu aufnehmen** oder übernimm ihn.

- Ein Clip liegt als Datei seiner Seite oder Unterhaltung, mit deren Rechten, und zählt wie jedes Hochladen zu deinem Speicher und dem des Arbeitsbereichs.
- Der Player spielt ihn mit 1×, 1,25×, 1,5× oder 2× ab.
- **Transkript:** nur mit einer lokalen Spracherkennung – **Lokal (Whisper)** bei der Transkription der Anrufe in der Administration (`CALLS_WHISPER_URL` oder eine `WHISPER_URL` ohne Schlüssel) und mit eingeschalteter KI im Arbeitsbereich. Dann folgt das Transkript im Hintergrund unter dem Player, und die Suche findet den Clip an seinen Worten. Bei **Externer Dienst** oder **Aus** bekommt ein Clip kein Transkript und geht nirgendwohin; in [verschlüsselten Bereichen](/encrypted-spaces) nie.
- Chrome, Edge und Firefox nehmen WebM auf, Safari MP4.

## Gäste ohne Konto dazuholen {since=0.14.0}

Ist der Baustein **Gastlinks** an, erstellt, wer den Anruf moderiert, unter **⋯ → Gastlink für diesen Anruf** einen Link zum Kopieren oder Teilen – auf Seiten, Whiteboards, in Kanälen und Direktnachrichten. Es gelten dieselben Regeln wie bei den [Gastlinks eines Meetings](/scheduled-meetings#gastlinks-und-warteraum): Gäste geben einen Namen ein; oben im Anruf erscheint ein farbiges Banner **1 wartet im Warteraum** mit **Hereinlassen** und **Ablehnen** je Person und **Alle hereinlassen**, dazu ein kurzer Hinweis mit leisem Ton – auch wenn der Anruf gerade als kleine Leiste läuft (dort steht **1 wartet**). Der Ton folgt deinem Benachrichtigungston und bleibt bei „Bitte nicht stören“ still. {since=0.14.0} Gäste sprechen, zeigen Kamera und Bildschirm, sehen nichts sonst aus dem Arbeitsbereich – außer einer Seite, die du unter **Für Gäste zeigen** über ihren [Freigabelink](/sharing) wählst. Einer Aufzeichnung stimmen sie zu wie Meeting-Gäste. Der Link endet mit dem Anruf; **Link aufheben** schickt alle Gäste vorher hinaus.

## Auf mehreren Geräten {since=0.14.0}

Bist du schon in einem Anruf und trittst ihm mit demselben Konto auf einem anderen Gerät oder in einem anderen Tab bei, fragt Flowplan dort: **Du bist schon auf einem anderen Gerät in diesem Anruf.**

- **Dieses Gerät hinzufügen:** Beide Geräte bleiben im Anruf. Das hinzugefügte Gerät kommt stumm, ohne Kamera und ohne Ton herein – so gibt es kein Echo, wenn beide im selben Raum stehen. Es eignet sich zum Bildschirm teilen oder fürs Whiteboard; Mikrofon und Ton schaltest du dort bei Bedarf an (**Ton auf diesem Gerät an**). In der Liste erscheinst du einmal, etwa als „Yannic (2 Geräte)“; Mikrofon, Bildschirm und gehobene Hand gelten je Gerät.
- **Hierher übertragen:** Der Anruf wechselt auf das neue Gerät. Das alte zeigt **Auf ein anderes Gerät übertragen.** und bietet **Hierher zurückholen** an.

Gut zu wissen:

- Du kannst mit höchstens **3 Geräten** im selben Anruf sein. Jedes Gerät zählt für die Höchstzahl des Anrufs mit (ohne Medienserver 12); für die Bildqualität zählt ein hinzugefügtes Gerät nur, solange es Mikrofon, Kamera oder Bildschirm sendet.
- Deine Rechte gelten auf allen Geräten gleich. Wer moderiert und dich entfernt, nimmt dich auf allen Geräten aus dem Anruf.
- Legst du auf dem Hauptgerät auf – oder reißt seine Verbindung ab –, übernimmt dein zuletzt aktives hinzugefügtes Gerät: Du bleibst im Anruf, die anderen sehen dich weder gehen noch kommen. Mikrofon und Ton bleiben dort, wie sie waren; das Gerät fragt **Du bist jetzt hier im Anruf – Ton an?**. Erst wenn dein letztes Gerät auflegt, verlässt du den Anruf. {since=0.14.0}
- Klingelt ein Anruf auf mehreren Geräten und du nimmst ihn auf einem an, hört er auf den anderen auf zu klingeln.

## Anrufe in den Apps

- **iPhone, iPad und Android:** Die [App](/mobile-apps#anrufe-in-der-app) führt Anrufe selbst – im Hintergrund bei gesperrtem Bildschirm wie ein Telefonanruf, mit Bild im Bild und Bluetooth; eingehende Anrufe klingeln auch bei geschlossener App und hören auf allen Geräten auf, sobald du auf einem annimmst oder ablehnst; Bildschirm teilen auch auf iPhone und iPad.
- **Desktop-App:** Anrufe laufen im Fenster wie im Browser. Für **Bildschirm teilen** fragt die App, welchen Bildschirm oder welches Fenster sie zeigen soll; eingehende Anrufe erscheinen als Mitteilung mit **Annehmen** und **Ablehnen**, solange das Fenster nicht vorn ist ([Desktop-App](/desktop-app#anrufe-in-der-desktop-app)).

## Wie groß ein Anruf werden kann {since=0.14.0}

Ohne Medienserver schickt jeder Browser sein Bild an jeden anderen. Damit alle verbunden bleiben, passt sich der Anruf seiner Größe an:

| Personen | Bild |
| --- | --- |
| 1 bis 3 | Video in voller Qualität (bis 720p) |
| 4 bis 6 | Video kleiner (bis 360p, 15 Bilder pro Sekunde) |
| 7 bis 12 | Nur Audio – Kamera und geteilter Bildschirm gehen aus |

Mehr als 12 Personen passen nicht in einen Anruf. Größere Anrufe mit Video trägt ein [Medienserver](/media-server); Admins sehen ab 7 Personen einen Hinweis darauf.

## Mit Medienserver {since=0.14.0}

Mit einem [Medienserver](/media-server#im-anruf) werden Anrufe größer und bekommen Moderation, Aufzeichnung, Breakout-Räume und einen Webinar-Modus; die Einzelheiten stehen dort.

## Datenschutz und Sicherheit {since=0.14.0}

- **Direkt und verschlüsselt:** Ton, Bild und Bildschirm gehen direkt zwischen den Browsern, verschlüsselt (DTLS-SRTP). Der Server sieht davon nichts – auch nicht den Chat im Anruf einer Seite, den er nur weiterreicht.
- **Kaum Daten:** Gespeichert ist nur, solange der Anruf läuft: wer drin ist, ob Mikrofon, Kamera und Bildschirm an sind und gehobene Hände. Mit dem Anruf ist es gelöscht. IP-Adressen speichert Flowplan nicht.
- **Rechte bei jedem Schritt:** Beim Beitreten, bei jeder Nachricht zwischen den Browsern und alle 15 Sekunden prüft der Server, ob du die Seite (oder die Unterhaltung) noch lesen darfst. Wer das Recht verliert, ist nach spätestens 15 Sekunden aus dem Anruf. Wer den Tab schließt, ist sofort draußen; bricht die Verbindung ab, nach gut einer Minute.
- **Was die Browser voneinander erfahren:** Für die direkte Verbindung tauschen die Browser ihre Netzadressen aus – wie bei jedem Anruf von Browser zu Browser. Läuft die Verbindung über einen TURN-Server, sehen die anderen nur dessen Adresse.
- **Googles STUN-Server:** Ohne eigenen STUN- oder TURN-Server der Instanz finden sich die Browser über Googles STUN-Server, der dabei deine IP-Adresse sieht – das steht im Anruf unter **Geräte**. Admins ersetzen ihn durch einen eigenen Server oder schalten STUN mit `STUN_URLS=none` ab ([STUN und TURN](/media-server#fuer-admins-stun-und-turn)). {since=0.14.0}
- **Nur Flowplan selbst:** Kamera, Mikrofon und Bildschirmfreigabe darf nur Flowplan selbst anfragen, nie ein eingebettetes Video oder eine Block-Erweiterung.
- **Effekte auf deinem Gerät:** Personenerkennung, Hintergrundbilder und die verstärkte Rauschunterdrückung laufen im Browser und kommen von deiner Flowplan-Instanz. Ein eigenes Hintergrundbild bleibt auf dem Gerät; Flowplan bekommt davon nichts. {since=0.14.0}
- **Mit Medienserver:** Ton und Bild gehen verschlüsselt zum Medienserver der Instanz, der sie weiterleitet; er selbst speichert nichts. Zugang gibt Flowplan mit einem Schlüssel, der nur fünf Minuten zum Verbinden gilt und nur erlaubt, was dein Recht im Anruf erlaubt – wer zuhört, kann nichts senden. Gespeichert wird nur eine Aufzeichnung, der alle zugestimmt haben, und die Fragen eines Webinars, solange es läuft. {since=0.14.0}
