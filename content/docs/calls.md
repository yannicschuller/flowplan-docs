---
keywords: Anruf, Anrufe, Videoanruf, Telefonieren, Huddle, Kanal, Direktnachricht, klingeln, annehmen, ablehnen, nicht stören, Besprechung, Bildschirm teilen, Bildschirmfreigabe, Mikrofon, Kamera, stummschalten, Hand heben, Reaktionen, Hintergrund weichzeichnen, Hintergrund unscharf, Zeiger, WebRTC, Peer-to-Peer, STUN, TURN, coturn, Medienserver, LiveKit, Aufzeichnung, aufzeichnen, Einwilligung, Transkript, Zusammenfassung, Breakout-Räume, Gruppenräume, Webinar, Bühne, Fragen, Q&A, moderieren, alle stummschalten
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
- **Stumm hinein:** Du trittst mit Mikrofon und Kamera aus bei und schaltest sie ein, wenn du sprechen willst. Der Browser fragt beim ersten Mal nach der Erlaubnis.
- **Ein Platz pro Person:** Trittst du in einem zweiten Tab bei, verlässt der erste den Anruf.
- **Im Chat:** Kanäle und Direktnachrichten haben ihren eigenen Anruf ([unten](#anrufe-im-chat)).

## Anrufe im Chat {since=0.14.0}

Ist auch der [Chat](/chat) eingeschaltet, steht das Telefon **Anruf starten** auch im Kopf eines Kanals und einer Direktnachricht. Teilnehmen darf, wer die Unterhaltung lesen darf; starten und sprechen, wer dort schreiben darf.

- **Direktnachricht:** Der Anruf beginnt sofort und klingelt bei allen anderen der Unterhaltung.
- **Kanal:** Zuerst fragt Flowplan nach einer Ankündigung (freiwillig). Im Kanal klingelt es nicht – alle sehen nur, dass ein Anruf läuft. Wen du in der Ankündigung mit **@** erwähnst, bei dem klingelt es; **@channel** klingelt bei niemandem.
- **Ankündigung:** Der Start erscheint als Nachricht „hat einen Anruf gestartet“ in der Unterhaltung, und über den Nachrichten steht **Anruf läuft · 2** mit **Beitreten**, solange er läuft.
- **Es klingelt:** Unten erscheint „… ruft dich an“ mit **Ablehnen** und **Annehmen**, eine halbe Minute lang, mit deinem Benachrichtigungston (bei „Aus“ einer Glocke). **Annehmen** öffnet die Unterhaltung und tritt bei. In der App kommt der Anruf als Push.
- **Bitte nicht stören:** Hast du [„Bitte nicht stören“ oder eine Ruhezeit](/chat#anwesenheit-und-status) an, klingelt es ohne Ton und ohne Push.

## Im Anruf {since=0.14.0}

| Schaltfläche | Was sie tut |
| --- | --- |
| **Mikrofon an** / **Stummschalten** | Schaltet dein Mikrofon ein oder aus. Die anderen sehen an deiner Kachel, wenn du stumm bist. |
| **Kamera an** / **Kamera aus** | Zeigt dein Kamerabild. Du siehst dich gespiegelt, die anderen nicht. |
| **Bildschirm teilen** | Teilt einen Bildschirm, ein Fenster oder einen Tab. Es teilt immer nur eine Person auf einmal. |
| **Hintergrund weichzeichnen** | Zeichnet hinter dir weich ([unten](#hintergrund-weichzeichnen)). |
| **Hand heben** | Zeigt eine Hand an deiner Kachel, bis du sie senkst oder jemand dich sprechen lässt. |
| **Reagieren** | 👍 👏 ❤️ 😂 🎉 🤔 🙌 😮 – steigt für ein paar Sekunden über dem Anruf auf. |
| **Chat im Anruf** | Nachrichten an alle im Anruf ([unten](#chat-im-anruf)). |
| **Geräte** | Mikrofon, Kamera und – wo der Browser es kann – Lautsprecher wählen. Die Wahl merkt sich der Browser. |
| **Auflegen** | Verlässt den Anruf. Geht die letzte Person, ist der Anruf zu Ende. |

### Zuhören und das Wort bekommen

Wer die Seite lesen, aber nicht kommentieren darf – Gäste des Arbeitsbereichs, oder alle mit Leserecht, solange Kommentare aus sind –, tritt **zuhörend** bei: hören, sehen, reagieren und die Hand heben, aber nicht sprechen, die Kamera zeigen oder schreiben. Wer kommentieren darf, sieht gehobene Hände oben im Anruf und klickt **Sprechen lassen**; **Wieder zuhören lassen** nimmt es zurück. Der Server prüft das bei jeder Nachricht – auch ein veränderter Browser kann als Zuhörer nichts senden.

### Auf einen geteilten Bildschirm zeigen

Ein geteilter Bildschirm erscheint groß über den Kacheln. Wer sprechen darf, zeigt mit der Maus darauf: Alle sehen den Zeiger mit Namen. Mit gedrückter Maustaste markierst du eine Stelle; die Markierung verblasst nach ein paar Sekunden. Auch wer teilt, sieht die Zeiger auf seinem eigenen Bild. Fremde Rechner fernsteuern geht bewusst nicht.

### Hintergrund weichzeichnen

Bietet die Kamera selbst einen Weichzeichner an (etwa die Studio-Effekte unter Windows oder macOS), nutzt Flowplan ihn. Sonst zeichnet der Browser das Bild weich und lässt die Mitte – wo du vor der Kamera sitzt – scharf. Dafür wird nichts heruntergeladen und kein Bild verlässt den Browser; Ränder deiner Silhouette erkennt dieser einfache Weichzeichner aber nicht.

### Chat im Anruf

Auf Seiten und Whiteboards gehen Nachrichten im Anruf an alle, die gerade im Anruf sind. Sie werden nirgends gespeichert: Wer später beitritt, sieht frühere Nachrichten nicht, und mit dem Anruf sind sie weg. Zuhörer lesen mit und schreiben, sobald sie sprechen dürfen.

Im Anruf eines Kanals oder einer Direktnachricht schreibt der Chat in die Unterhaltung: Die Nachrichten bleiben dort wie jede andere, für alle, die die Unterhaltung lesen dürfen. In verschlüsselten Bereichen bleibt der Chat des Anrufs flüchtig.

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

Hat die Instanz einen [Medienserver](/media-server) (LiveKit), schickt jeder Browser sein Bild nur einmal dorthin, und der Medienserver verteilt es. Am Anruf selbst ändert sich nichts – dieselben Schaltflächen, dieselben Rechte –, aber:

- **Größe:** bis zu 100 Personen (die Administration kann das ändern), Video bei jeder Größe. Viele Personen verteilen sich auf Seiten mit Kacheln (**‹** und **›**); wer gerade spricht, erscheint groß darüber.
- **Weitere Werkzeuge:** Hinter **⋯** liegen Aufzeichnen, Moderieren, Breakout-Räume und Webinar. Was einen Medienserver braucht, ist ohne ihn ausgegraut, mit einem Hinweis für die Administration.

### Moderieren

Wer einen Anruf gestartet hat, moderiert ihn – auf einer Seite auch alle mit Bearbeitungsrechten. Unter **⋯ → Moderieren**:

- **Alle stummschalten:** schaltet jedes Mikrofon aus. Jede Person kann sich danach wieder einschalten.
- **Alle Hände senken.**
- **Entfernen** (neben dem Namen): Die Person ist sofort draußen und kann diesem Anruf nicht wieder beitreten, solange er läuft.

### Aufzeichnen

Unter **⋯ → Aufzeichnen** wählt, wer den Anruf moderiert (ihn gestartet hat, das Meeting organisiert oder die Seite bearbeiten darf), {since=0.14.0} **Bild und Ton (MP4)** oder **Nur Ton** und optional **Mit Transkript und Zusammenfassung**, dann **Alle um Zustimmung bitten**.

- **Alle müssen zustimmen:** Jede Person im Anruf sieht die Bitte mit **Zustimmen** und **Ablehnen**. Aufgezeichnet wird erst, wenn alle zugestimmt haben. Lehnt jemand ab oder antworten nicht alle innerhalb von zwei Minuten, wird nicht aufgezeichnet – wer abgelehnt hat, erfährt niemand.
- **Wer später kommt,** sieht vor dem Beitreten, dass aufgezeichnet wird, und tritt nur mit **Zustimmen und beitreten** bei.
- **Gäste** eines [Gastlinks](/scheduled-meetings#gastlinks-und-warteraum) werden auf ihrer Gastseite gefragt wie Mitglieder und kommen in einen aufgezeichneten Anruf nur mit Zustimmung; wer ablehnt, bleibt anonym. {since=0.14.0}
- **Sichtbar:** Solange aufgezeichnet wird, steht **Wird aufgezeichnet** im Anruf und in der kleinen Leiste. **Aufzeichnung beenden** kann jede Person im Anruf.
- **Wohin:** Die Aufnahme wird eine Datei der Seite des Anrufs – mit deren Rechten, im Speicher der Instanz. Im Anruf eines Kanals oder einer Direktnachricht kommt sie als Nachricht in die Unterhaltung. Nach der Aufbewahrungszeit der Instanz (Standard 30 Tage) wird sie gelöscht.
- **Transkript und Zusammenfassung:** Mit Transkript entsteht unter der Seite eine Seite **Anruf – … – Datum** mit der Zusammenfassung der KI, einem Link zur Aufnahme und dem Transkript mit Zeitmarken (in einer Unterhaltung als Markdown-Datei). Das braucht eine Spracherkennung der Instanz und die KI im Arbeitsbereich; die Zusammenfassung läuft über die KI der Instanz mit deinen KI-Rechten.
- **Nicht aufgezeichnet** wird in Ende-zu-Ende-verschlüsselten Bereichen – der Server würde speichern, was er nicht lesen darf.

### Breakout-Räume

Unter **⋯ → Breakout-Räume** teilt, wer moderiert, alle auf mehrere Räume auf: Anzahl der Räume, optional eine Zeit in Minuten und eine Aufgabe, dann **Gleichmäßig aufteilen**. Wer moderiert, bleibt im Hauptraum und kann danach jede Person über die Auswahl neben ihrem Namen in einen anderen Raum schieben – auch sich selbst, um in einen Raum hineinzuschauen.

- In jedem Raum hören und sehen sich nur die Personen dieses Raums; auch Chat, Reaktionen und Zeiger bleiben im Raum. Oben steht, in welchem Raum du bist, mit der verbleibenden Zeit.
- **Nachricht an alle Räume** erscheint in jedem Raum.
- **Alle zurückholen** – oder das Ende der Zeit – bringt alle in den Hauptraum.

**Ein Whiteboard-Bereich je Raum:** Läuft der Anruf auf einem Whiteboard, ist **Jeder Raum bekommt einen Rahmen auf diesem Whiteboard** angehakt: Flowplan legt in einem freien Bereich je Raum einen Rahmen an, benannt nach dem Raum, und das Whiteboard jeder Person springt zum Rahmen ihres Raums; Zeiger aus anderen Räumen siehst du dort nicht. Auf einer Seite ohne Whiteboard oder in einem Kanal eines Bereichs legt **Whiteboard für die Räume anlegen** ein neues Whiteboard mit denselben Rechten an – unter der Seite oder im Bereich des Kanals (**Zum Rahmen deines Raums** im Anruf). Rahmen anlegen kann, wer moderiert und das Whiteboard bearbeiten darf; zeichnen kann, wer es bearbeiten darf, die anderen schauen zu. Nach **Alle zurückholen** zeigt das Whiteboard wieder, was vorher zu sehen war; die Rahmen bleiben. {since=0.14.0}

Breakout-Räume gehen auch ohne Medienserver: Dann ist jeder Raum ein kleiner Anruf von Browser zu Browser, mit denselben Grenzen.

### Webinar

Für große Runden (etwa ab 100 Personen) schaltet, wer moderiert, unter **⋯ → Webinar** um: Dann senden nur die Personen auf der Bühne Bild und Ton – wer den Anruf gestartet hat und wen die Moderation dazuholt. Alle anderen sehen und hören zu; die Kacheln zeigen nur die Bühne und darunter, wie viele im Publikum sind.

- **Fragen:** Alle stellen Fragen in der Liste **Fragen** und unterstützen andere mit **↑**. Offene Fragen mit den meisten Stimmen stehen oben. Wer moderiert, markiert sie als beantwortet oder löscht sie; eigene Fragen löscht jede Person selbst. Die Liste verschwindet mit dem Anruf.
- **Chat im Anruf:** bleibt für alle, die kommentieren dürfen.
- **Auf die Bühne:** Eine gehobene Hand holt die Moderation mit **Auf die Bühne holen** dazu; **Wieder zuhören lassen** nimmt es zurück.
- **Anmeldung über den Gastlink** einer Besprechung, **Aufzeichnung** und **Transkript** funktionieren wie oben.

## Datenschutz und Sicherheit {since=0.14.0}

- **Direkt und verschlüsselt:** Ton, Bild und Bildschirm gehen direkt zwischen den Browsern, verschlüsselt (DTLS-SRTP). Der Server sieht davon nichts – auch nicht den Chat im Anruf einer Seite, den er nur weiterreicht.
- **Kaum Daten:** Gespeichert ist nur, solange der Anruf läuft: wer drin ist, ob Mikrofon, Kamera und Bildschirm an sind und gehobene Hände. Mit dem Anruf ist es gelöscht. IP-Adressen speichert Flowplan nicht.
- **Rechte bei jedem Schritt:** Beim Beitreten, bei jeder Nachricht zwischen den Browsern und alle 15 Sekunden prüft der Server, ob du die Seite (oder die Unterhaltung) noch lesen darfst. Wer das Recht verliert, ist nach spätestens 15 Sekunden aus dem Anruf. Wer den Tab schließt, ist sofort draußen; bricht die Verbindung ab, nach gut einer Minute.
- **Was die Browser voneinander erfahren:** Für die direkte Verbindung tauschen die Browser ihre Netzadressen aus – wie bei jedem Anruf von Browser zu Browser. Läuft die Verbindung über einen TURN-Server, sehen die anderen nur dessen Adresse.
- **Googles STUN-Server:** Ohne eigenen STUN- oder TURN-Server der Instanz finden sich die Browser über Googles STUN-Server, der dabei deine IP-Adresse sieht – das steht im Anruf unter **Geräte**. {since=0.14.0}
- **Nur Flowplan selbst:** Kamera, Mikrofon und Bildschirmfreigabe darf nur Flowplan selbst anfragen, nie ein eingebettetes Video oder eine Block-Erweiterung.
- **Mit Medienserver:** Ton und Bild gehen verschlüsselt zum Medienserver der Instanz, der sie weiterleitet; er selbst speichert nichts. Zugang gibt Flowplan mit einem Schlüssel, der nur fünf Minuten zum Verbinden gilt und nur erlaubt, was dein Recht im Anruf erlaubt – wer zuhört, kann nichts senden. Gespeichert wird nur eine Aufzeichnung, der alle zugestimmt haben, und die Fragen eines Webinars, solange es läuft. {since=0.14.0}
