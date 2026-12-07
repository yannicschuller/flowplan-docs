---
keywords: Medienserver, LiveKit, SFU, große Anrufe, Webinar, Aufzeichnung, Egress, Transkript, Whisper, faster-whisper, speaches, Spracherkennung, Dimensionierung, Bandbreite, UDP, Ports, Helm, Docker Compose, Webhook
---

# Medienserver

Ohne Medienserver gehen [Anrufe](/calls) direkt von Browser zu Browser – bis 12 Personen, Video bis 6. Ein Medienserver (LiveKit) trägt größere Anrufe mit Video, Webinare, Breakout-Räume in eigenen Räumen und Aufzeichnungen mit Transkript und KI-Zusammenfassung. Er ist optional; ohne ihn bleibt alles, wie es ist.

## Was sich mit dem Medienserver ändert {since=0.14.0}

- **Große Anrufe:** bis zu `CALLS_MAX_PARTICIPANTS` Personen (Standard 100), Video bei jeder Größe. Jeder Browser sendet einmal (in mehreren Qualitätsstufen) und empfängt nur, was er zeigt – so bleibt ein Anruf auch mit wenig Bandbreite flüssig.
- **Aufzeichnung** mit der Zustimmung aller, als MP4 oder nur Ton (mit LiveKit Egress), gespeichert als Datei der Seite oder Unterhaltung des Anrufs; **Transkript und Zusammenfassung** daneben.
- **Webinare** mit Bühne, Publikum und Fragenliste; **Moderieren** (alle stummschalten, Hände senken, entfernen).
- **Die Rechte bleiben in Flowplan:** Flowplan stellt für jede Person einen Zugangsschlüssel für genau einen Raum aus, fünf Minuten gültig zum Verbinden, mit genau den Rechten aus dem Anruf – wer zuhört, darf nur empfangen. Niemand bekommt Verwaltungs-, Aufnahme- oder Datenkanal-Rechte bei LiveKit.
- **Mehrere Geräte einer Person:** Jedes hinzugefügte Gerät verbindet sich unter einer eigenen Kennung (Konto und Gerät), das Hauptgerät unter der des Kontos. Übernimmt ein hinzugefügtes Gerät, weil das Hauptgerät auflegt oder die Verbindung verliert, holt es sich einen neuen Schlüssel und verbindet sich kurz neu unter der Kennung des Kontos; die anderen sehen die Person dabei nicht gehen. {since=0.14.0}

Ohne Medienserver sind diese Werkzeuge im Anruf ausgegraut, mit einem Hinweis für die Administration. Breakout-Räume gehen auch ohne ihn.

## Mit Docker Compose einrichten {since=0.14.0}

> [!ADMIN]
> Das Compose-Profil `calls` startet neben coturn ([STUN und TURN](/calls)) auch LiveKit, das Redis-kompatible Valkey für LiveKit und eine lokale Spracherkennung (Whisper). Das Profil `recording` fügt LiveKit Egress für Aufzeichnungen hinzu.

::: steps

1. Schlüssel und Geheimnis (mindestens 32 Zeichen) erzeugen und mit der Adresse in die `.env` schreiben:

   ```bash
   LIVEKIT_URL=wss://livekit.example.org
   LIVEKIT_API_KEY=flowplan
   LIVEKIT_API_SECRET=$(openssl rand -hex 32)
   LIVEKIT_API_URL=http://livekit:7880
   ```

2. Im Reverse Proxy `livekit.example.org` an `127.0.0.1:7880` weiterleiten, mit WebSockets (bei Caddy: `livekit.example.org { reverse_proxy 127.0.0.1:7880 }`).
3. In der Firewall **7882/UDP** (Ton und Bild aller Anrufe über einen Port) und **7881/TCP** (Ausweichweg hinter strengen Firewalls) öffnen. Steht der Server hinter NAT, `LIVEKIT_NODE_IP` auf die öffentliche Adresse setzen.
4. Starten:

   ```bash
   docker compose --profile calls up -d
   ```

:::

LiveKit meldet Räume, Personen und Aufzeichnungen per Webhook an `http://flowplan:3000/api/webhooks/livekit`; Flowplan prüft die Signatur jeder Meldung mit dem Geheimnis. Einen eigenen LiveKit-Server (oder LiveKit Cloud) bindest du genauso an: die drei Variablen setzen und den Webhook dort auf `https://<deine-domain>/api/webhooks/livekit` richten.

Die Adresse aus `LIVEKIT_URL` nimmt Flowplan nur dann in die Content Security Policy (`connect-src`) auf, wenn der Medienserver eingerichtet ist.

## Aufzeichnungen {since=0.14.0}

> [!ADMIN]
> LiveKit Egress setzt einen Raum mit einem Browser ohne Fenster zu einem Video zusammen (Raster) und schreibt es als MP4 – oder nur den Ton als OGG – in einen Ordner, den Egress und Flowplan teilen. Flowplan übernimmt jede fertige Datei in seinen Speicher (lokal oder S3) und löscht sie im geteilten Ordner.

```bash
# in der .env
LIVEKIT_EGRESS=on
LIVEKIT_EGRESS_DIR=/app/call-recordings
```

```bash
docker compose --profile calls --profile recording up -d
```

- **Einwilligung:** Aufzeichnen kann nur, wer den Anruf moderiert; aufgezeichnet wird erst, wenn alle im Anruf zugestimmt haben – auch Gäste eines Meetings; wer später beitritt, stimmt vorher zu ([Aufzeichnen](/calls#aufzeichnen)). {since=0.14.0}
- **Aufbewahrung:** unter **Einstellungen → Instanz → Name & Version → Anrufe → Aufzeichnungen aufbewahren** (Standard 30 Tage, 0 = bis jemand sie löscht). Danach löscht Flowplan die Datei; ein Transkript bleibt.
- **Speicher:** Die Aufnahme zählt zum Speicher der Person, die sie angefragt hat, und zum Kontingent des Arbeitsbereichs.

## Transkript und Zusammenfassung {since=0.14.0}

> [!ADMIN]
> Unter **Einstellungen → Instanz → Name & Version → Anrufe → Spracherkennung für Transkripte** wählst du, wer die Aufnahme abschreibt:
>
> - **Lokal (Whisper):** faster-whisper auf dem eigenen Server – nichts verlässt ihn. Das Profil `calls` bringt den Dienst `whisper` mit (speaches, Modell `small`): `CALLS_WHISPER_URL=http://whisper:8000` setzen. Ohne eigene Variable nimmt Flowplan `WHISPER_URL`, wenn sie keinen API-Schlüssel braucht.
> - **Externer Dienst:** ein OpenAI-kompatibler Dienst (`POST /v1/audio/transcriptions`) mit `CALLS_TRANSCRIBE_URL` (nur `https://`), `CALLS_TRANSCRIBE_API_KEY` und `CALLS_TRANSCRIBE_MODEL`. Dorthin geht nur der Ton – mit Modell, Sprache und Format, ohne Namen, Titel oder Wortliste.
> - **Aus.**

Neuere speaches-Versionen laden Modelle nicht selbst; einmalig herunterladen, etwa aus dem Flowplan-Container:

```sh
node -e "fetch('http://whisper:8000/v1/models/Systran/faster-whisper-small',{method:'POST'}).then(r=>console.log(r.status))"
```

Ein Transkript entsteht nur, wo der Arbeitsbereich die KI eingeschaltet hat. Die Zusammenfassung schreibt die KI der Instanz mit den KI-Rechten der Person, die aufzeichnen ließ – ihre Schalter, Zugriffsregeln und Kontingente gelten. Gibt es keine KI, bleibt das Transkript ohne Zusammenfassung.

## Kubernetes (Helm) {since=0.14.0}

> [!ADMIN]
> LiveKit läuft mit seinen eigenen Charts ([livekit-helm](https://github.com/livekit/livekit-helm): `livekit-server`, für Aufzeichnungen `egress`). Das Chart von Flowplan bindet ihn an: `calls.livekit.url` (die Adresse für die Browser), `calls.livekit.apiUrl` (die API im Cluster), `LIVEKIT_API_KEY` und `LIVEKIT_API_SECRET` im `existingSecret`. Für Aufzeichnungen `calls.egress.enabled` mit einem ReadWriteMany-Volume (`calls.egress.existingClaim`), in das die Egress-Pods schreiben; `calls.whisper.enabled` startet die lokale Spracherkennung, `calls.transcribe.url` nennt einen externen Dienst ([Kubernetes](/kubernetes)).

## Größe planen {since=0.14.0}

Ein Medienserver braucht eigene CPU und vor allem Bandbreite. Richtwerte für einen Anruf gleichzeitig mit Video (reine Audio-Anrufe brauchen einen Bruchteil):

| Besprechung | CPU | RAM | Bandbreite |
| --- | --- | --- | --- |
| 10 Personen | 2 Kerne | 2 GB | ~20 Mbit/s |
| 25 Personen | 2–4 Kerne | 4 GB | 50–75 Mbit/s |
| 50 Personen | 4 Kerne | 8 GB | 100–150 Mbit/s |
| 100 Personen | 8 Kerne | 16 GB | 250–300 Mbit/s |
| 150+ Personen | 16 Kerne | 16+ GB | 400+ Mbit/s |

| Webinar (wenige Vortragende) | CPU | Bandbreite |
| --- | --- | --- |
| 100 Zuschauende | 2–4 Kerne | 150–250 Mbit/s |
| 500 Zuschauende | 8 Kerne | 0,8–1,2 Gbit/s |
| 1.000 Zuschauende | 16 Kerne | 1,5–2,5 Gbit/s |
| 3.000+ Zuschauende | mehrere LiveKit-Knoten | |

- **Aufzeichnung:** Jede laufende Aufzeichnung braucht 2–4 Kerne für Egress.
- **Spracherkennung:** Whisper mit dem Modell `small` schreibt eine Stunde Ton auf 4 Kernen in etwa 15–30 Minuten ab.
- Mehr zur Größe der Instanz selbst: [Dimensionierung](/sizing).

## Überwachung {since=0.14.0}

Die [Überwachung](/monitoring) zeigt eine Kachel **Medienserver**: erreichbar (die API von LiveKit antwortet), wie viele Räume laufen, die Version (wie die Browser sie beim Verbinden erfahren) und ob Aufzeichnungen eingeschaltet sind. Die Antwort der Admin-API enthält dazu das Feld `health.mediaServer`.

## Variablen {since=0.14.0}

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `LIVEKIT_URL` | *leer* | Adresse, die Browser erreichen (`wss://…`; `ws://` nur für `localhost`). Mit Schlüssel und Geheimnis schaltet sie den Medienserver ein. |
| `LIVEKIT_API_KEY` | *leer* | Schlüssel aus den `keys` von LiveKit. |
| `LIVEKIT_API_SECRET` | *leer* | Das Geheimnis dazu (mindestens 32 Zeichen). Nur als Umgebungsvariable, nie gespeichert. |
| `LIVEKIT_API_URL` | aus `LIVEKIT_URL` | Wie Flowplan die API von LiveKit erreicht, etwa `http://livekit:7880`. |
| `LIVEKIT_NODE_IP` | *leer* | Nur Compose-Profil `calls`: die öffentliche Adresse von LiveKit hinter NAT. |
| `CALLS_MAX_PARTICIPANTS` | `100` | Personen je Anruf mit Medienserver (2 bis 5000). Ohne Medienserver bleibt es bei 12. |
| `LIVEKIT_EGRESS` | *aus* | `on`: Aufzeichnungen mit LiveKit Egress. |
| `LIVEKIT_EGRESS_DIR` | *leer* | Der geteilte Ordner, wie Flowplan ihn sieht (Compose: `/app/call-recordings`). |
| `LIVEKIT_EGRESS_PATH` | `/out` | Derselbe Ordner, wie Egress ihn sieht. |
| `CALLS_WHISPER_URL` | *leer* | Lokale Spracherkennung (OpenAI-kompatibel), etwa `http://whisper:8000`. |
| `CALLS_WHISPER_MODEL` | `Systran/faster-whisper-small` | Ihr Modell. |
| `CALLS_TRANSCRIBE_URL` | *leer* | Externer OpenAI-kompatibler Dienst (`https://`). |
| `CALLS_TRANSCRIBE_API_KEY` | *leer* | Sein Schlüssel – ein Geheimnis, nur als Umgebungsvariable. |
| `CALLS_TRANSCRIBE_MODEL` | `whisper-1` | Sein Modell. |
| `CALLS_TRANSCRIBE_UPLOAD_MAX_MB` | `25` | Größte Datei, die der Dienst annimmt; längere Aufnahmen gehen in Teilen. |

## Für Admins: STUN und TURN {since=0.14.0}

> [!ADMIN]
> Damit sich zwei Browser finden, fragen sie einen STUN-Server nach ihrer öffentlichen Adresse. Ohne weitere Einstellung ist das `stun:stun.l.google.com:19302`. Das reicht hinter den meisten Routern. Hinter strengen Firewalls (manche Firmen- und Hotelnetze) kommt eine direkte Verbindung nicht zustande; dann leitet ein **TURN-Server** die verschlüsselten Daten weiter. Ohne TURN zeigt der Anruf dann „Keine Verbindung zu …“ mit dem Hinweis, dass die Administration einen TURN-Server einrichten kann. Solche Fehlschläge zählt Flowplan je Tag (nur die Zahl); ohne TURN empfiehlt die [Überwachung](/monitoring) dann, einen TURN-Server einzurichten. Ton und Bild leitet Flowplan selbst nie weiter.
>
> Googles STUN-Server sieht die IP-Adressen der Teilnehmenden: Dann zeigen die Einstellungen der Anrufe einen Hinweis, und die [Überwachung](/monitoring) empfiehlt einen eigenen TURN/STUN (Compose-Profil `calls`) oder `STUN_URLS=none`. {since=0.14.0}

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
