---
keywords: Anruf, Anrufe, Videoanruf, Telefonieren, Huddle, Besprechung, Bildschirm teilen, Bildschirmfreigabe, Mikrofon, Kamera, stummschalten, Hand heben, Reaktionen, Hintergrund weichzeichnen, Hintergrund unscharf, Zeiger, WebRTC, Peer-to-Peer, STUN, TURN, coturn
---

# Anrufe

Sprich mit Audio, Video und geteiltem Bildschirm direkt auf einer Seite oder einem Whiteboard – von Browser zu Browser, ohne Medienserver.

## Anrufe einschalten {since=0.14.0}

Anrufe sind ein eigener Baustein und in jedem Arbeitsbereich zunächst aus. Die Eigentümer schalten sie unter **Einstellungen → Arbeitsbereich → Funktionen → Anrufe** ein ([Funktionen des Arbeitsbereichs](/workspace-appearance#funktionen-des-arbeitsbereichs)). Admins können sie für die ganze Instanz abschalten ([Funktionen dieser Instanz](/instance-features)); dann lehnt der Server auch jeden Beitritt ab. Wer Anrufe nur für sich ausblendet, sieht keine Schaltfläche dafür.

## Einen Anruf starten {since=0.14.0}

- **Starten:** Im Kopf einer Seite oder eines Whiteboards steht das Telefonsymbol **Anruf starten**. Starten kann, wer die Seite kommentieren darf: Bearbeiter und Eigentümer, und Mitglieder mit Leserecht, solange Kommentare an sind.
- **Beitreten:** Wer die Seite öffnet, während ein Anruf läuft, sieht **Anruf läuft · 3** – ein Klick, und du bist dabei. Zeigst du darauf, stehen dort die Namen.
- **Daneben arbeiten:** Der Anruf dockt rechts neben der Seite an, die Seite bleibt ganz bedienbar. Auf Whiteboards funktioniert die Moderation wie immer – **Folge mir**, Abstimmung, Timer und privater Modus ([Whiteboards gemeinsam nutzen](/whiteboard-collaboration)).
- **Als kleine Leiste:** × oder ++Esc++ machen aus dem Anruf eine kleine Leiste unten rechts; der Anruf läuft weiter, auch wenn du andere Seiten öffnest oder die Spalte für einen Eintrag oder ein PDF gebraucht wird. **Öffnen** holt ihn zurück, **Zur Seite** springt zur Seite des Anrufs.
- **Stumm hinein:** Du trittst mit Mikrofon und Kamera aus bei und schaltest sie ein, wenn du sprechen willst. Der Browser fragt beim ersten Mal nach der Erlaubnis.
- **Ein Platz pro Person:** Trittst du in einem zweiten Tab bei, verlässt der erste den Anruf.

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

Nachrichten im Anruf gehen an alle, die gerade im Anruf sind. Sie werden nirgends gespeichert: Wer später beitritt, sieht frühere Nachrichten nicht, und mit dem Anruf sind sie weg. Zuhörer lesen mit und schreiben, sobald sie sprechen dürfen.

## Wie groß ein Anruf werden kann {since=0.14.0}

Ohne Medienserver schickt jeder Browser sein Bild an jeden anderen. Damit alle verbunden bleiben, passt sich der Anruf seiner Größe an:

| Personen | Bild |
| --- | --- |
| 1 bis 3 | Video in voller Qualität (bis 720p) |
| 4 bis 6 | Video kleiner (bis 360p, 15 Bilder pro Sekunde) |
| 7 bis 12 | Nur Audio – Kamera und geteilter Bildschirm gehen aus |

Mehr als 12 Personen passen nicht in einen Anruf. Für größere Anrufe mit Video ist ein Medienserver geplant; Admins sehen ab 7 Personen einen Hinweis darauf.

## Datenschutz und Sicherheit {since=0.14.0}

- **Direkt und verschlüsselt:** Ton, Bild und Bildschirm gehen direkt zwischen den Browsern, verschlüsselt (DTLS-SRTP). Der Server sieht davon nichts – auch nicht den Chat im Anruf, den er nur weiterreicht.
- **Kaum Daten:** Gespeichert ist nur, solange der Anruf läuft: wer drin ist, ob Mikrofon, Kamera und Bildschirm an sind und gehobene Hände. Mit dem Anruf ist es gelöscht. IP-Adressen speichert Flowplan nicht.
- **Rechte bei jedem Schritt:** Beim Beitreten, bei jeder Nachricht zwischen den Browsern und alle 15 Sekunden prüft der Server, ob du die Seite noch lesen darfst. Wer das Recht verliert, ist nach spätestens 15 Sekunden aus dem Anruf. Wer den Tab schließt, ist sofort draußen; bricht die Verbindung ab, nach gut einer Minute.
- **Was die Browser voneinander erfahren:** Für die direkte Verbindung tauschen die Browser ihre Netzadressen aus – wie bei jedem Anruf von Browser zu Browser. Läuft die Verbindung über einen TURN-Server, sehen die anderen nur dessen Adresse.
- **Nur Flowplan selbst:** Kamera, Mikrofon und Bildschirmfreigabe darf nur Flowplan selbst anfragen, nie ein eingebettetes Video oder eine Block-Erweiterung.

## Für Admins: STUN und TURN {since=0.14.0}

> [!ADMIN]
> Damit sich zwei Browser finden, fragen sie einen STUN-Server nach ihrer öffentlichen Adresse. Ohne weitere Einstellung ist das `stun:stun.l.google.com:19302`. Das reicht hinter den meisten Routern. Hinter strengen Firewalls (manche Firmen- und Hotelnetze) kommt eine direkte Verbindung nicht zustande; dann leitet ein **TURN-Server** die verschlüsselten Daten weiter. Ohne TURN zeigt der Anruf dann „Keine Verbindung zu …“ mit dem Hinweis, dass die Administration einen TURN-Server einrichten kann. Solche Fehlschläge zählt Flowplan je Tag (nur die Zahl); ohne TURN empfiehlt die [Überwachung](/monitoring) dann, einen TURN-Server einzurichten. Ton und Bild leitet Flowplan selbst nie weiter.

Mit Docker Compose bringt Flowplan coturn im Profil `calls` mit:

::: steps

1. Ein Geheimnis erzeugen und mit der Adresse des Servers in die `.env` schreiben:

   ```bash
   TURN_SECRET=$(openssl rand -hex 32)
   TURN_URLS=turn:turn.example.org:3478?transport=udp,turn:turn.example.org:3478?transport=tcp
   ```

2. In der Firewall 3478 (UDP und TCP) und die Weiterleitungs-Ports 49160–49200/UDP öffnen.
3. Starten:

   ```bash
   docker compose --profile calls up -d
   ```

:::

Flowplan gibt das Geheimnis nie heraus: Jede Person bekommt beim Beitreten Zugangsdaten, die nach 12 Stunden ablaufen (`TURN_TTL`), im REST-Format von coturn. Der Benutzername enthält kein Konto, das Protokoll von coturn erfährt also nicht, wer telefoniert. coturn läuft im Netz des Hosts und leitet nie an private Adressen weiter (`denied-peer-ip` für 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 127.0.0.0/8, 100.64.0.0/10, 169.254.0.0/16 und die privaten IPv6-Netze) – so lässt sich darüber nichts im Netz des Servers erreichen. Ein eigener TURN-Server statt des Profils geht genauso – mit `use-auth-secret` und demselben `static-auth-secret`.

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `TURN_URLS` | *leer* | Adressen des TURN-Servers, durch Komma getrennt, etwa `turn:turn.example.org:3478?transport=udp,turn:turn.example.org:3478?transport=tcp` (auch `turns:`). Wirkt nur zusammen mit `TURN_SECRET`; ohne bleiben Anrufe bei STUN. |
| `TURN_SECRET` | *leer* | Das `static-auth-secret` von coturn, etwa aus `openssl rand -hex 32`. |
| `TURN_TTL` | `43200` | Wie lange die Zugangsdaten gelten, in Sekunden (600 bis 172800). |
| `STUN_URLS` | *leer* | STUN-Server, durch Komma getrennt. Leer: die Adresse des TURN-Servers, wenn einer gesetzt ist, sonst `stun:stun.l.google.com:19302`. `none` schaltet STUN ab – dann verbinden sich nur Browser im selben Netz. |
| `TURN_EXTERNAL_IP` | *leer* | Nur für das Compose-Profil `calls`: die öffentliche Adresse, unter der Browser coturn erreichen, wenn der Host hinter NAT steht (`external-ip` von coturn). |
| `TURN_REALM` | `flowplan` | Nur für das Compose-Profil `calls`: der `realm` von coturn. |
