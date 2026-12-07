---
keywords: Startseite, Widget, Fokus, Pomodoro, Timer, Fokuszeit, Zeiterfassung, Stunden, focus
---

# Widgets der Startseite

Was jedes Widget der Startseite zeigt – und wie du mit **Fokus & Zeit** konzentriert arbeitest und deine Stunden im Blick behältst.

Wie du Widgets hinzufügst, verschiebst und einstellst, steht unter [Startseite anpassen](/first-steps#startseite-anpassen). Jedes Widget hat im Zahnrad eine eigene Überschrift und, wo es passt, weitere Einstellungen.

## Die Widgets

| Widget | Zeigt |
| --- | --- |
| **Begrüßung** | Deinen Namen, das Datum und einen Satz für den Tag. |
| **Zuletzt bearbeitet** | Seiten, an denen zuletzt gearbeitet wurde – oder als **Zuletzt angesehen** die, die du zuletzt geöffnet hast. |
| **Favoriten** | Seiten und Einträge mit Stern. |
| **In deinem Arbeitsbereich** | Die obersten Seiten aller Bereiche oder eines Bereichs. |
| **Posteingang** | Erwähnungen, Kommentare und Zuweisungen. |
| **Aktivität** | Wer zuletzt was im Arbeitsbereich geändert hat. |
| **Meine Aktivität** | Seiten, die du erstellt und bearbeitet hast – pro Woche, Monat oder Jahr, nur für dich sichtbar. |
| **Diese Woche** | Bearbeitete Seiten, erledigte Einträge, offene Aufgaben und erfasste Zeit seit Montag. Erledigte Einträge zählen nur, wenn du sie und ihren Status sehen darfst. {since=0.11.5} |
| **Meine Aufgaben** | Fällige Aufgaben zum Abhaken – deine oder die einer Datenbankansicht. |
| **Termine** | Die nächsten Tage aus Kalenderansichten und verbundenen Kalendern. |
| **Datenbankansicht** | Eine Ansicht als kompakte Liste, Tabelle oder Board. |
| **Gewohnheiten** | Die Gewohnheiten von heute zum Abhaken. |
| **Zähler** | Anzahl, Summe oder Durchschnitt einer Ansicht mit Verlauf. |
| **Fällige Karten** | Was du heute in deinen [Lernkarten](/flashcards)-Stapeln wiederholen kannst, mit Serie und Start. |
| **Was hast du heute vor?** | Schnellstarts für eine neue Seite, eine Notiz oder ein Projekt. |
| **Journal heute** | Der heutige Eintrag mit Serie – und schnell ein paar Zeilen dazuschreiben. |
| **Angeheftete Seite** | Eine Seite mit Vorschau und Unterseiten. |
| **Schnell erfassen** | Eine Idee in die Erfassungsdatenbank schreiben. |
| **Notizzettel** | Ein kleiner Zettel nur für dich, auf allen Geräten. |
| **Fokus & Zeit** | Fokuszeit starten, Zeit auf einen Eintrag buchen, laufende Zeiterfassung und Stunden dieser Woche (siehe unten). |
| **Links** | Deine Lesezeichen an einem Ort. |
| **Instanz-Status** | Sicherungen, Fehlerquote, Hintergrunddienste und Speicher – nur für Admins. |

In der Auswahl stehen sie in vier Gruppen: **Überblick**, **Planen**, **Schreiben & erfassen** und **Werkzeuge**.

## Fokus & Zeit

Das Widget verbindet einen Fokus-Timer nach der Pomodoro-Methode mit deiner Zeiterfassung.

### Eine Fokuszeit starten

Ohne laufende Fokuszeit zeigt das Widget Knöpfe mit Minuten: deine eingestellte Länge, 25 und 50 Minuten (doppelte fallen weg). Ein Klick startet die Fokuszeit. Die Länge stellst du im Zahnrad unter **Fokuszeit in Minuten** ein – 5 bis 120, Standard 25.

Während sie läuft, steht dort **Fokus** mit der Restzeit (Minuten und Sekunden). Ist sie um, beginnt von selbst eine **Pause** von 5 Minuten mit eigener Restzeit; danach zeigt das Widget wieder die Start-Knöpfe. **Beenden** bricht die Fokuszeit oder die Pause sofort ab.

Am Ende gibt es im Browser keinen Ton und keine Mitteilung – das Widget wechselt nur in die Pause. Startest du sie in der App für iPhone oder Android, zeigt die App die Restzeit als Live-Aktivität bzw. laufende Mitteilung und folgt dem Wechsel in die Pause ([Live-Aktivitäten](/mobile-widgets#live-aktivitaeten-und-laufende-mitteilungen)).

Es gibt eine Fokuszeit pro Person: Startest du sie auf der Startseite, siehst du sie auch auf deinen anderen Geräten und in den Widgets der Apps – und kannst sie dort beenden.

### Zeiterfassung und Stunden

- **Laufende Zeiterfassung**: Läuft gerade eine [Zeiterfassung](/projects-and-tickets#zeiterfassung) an einem Eintrag, zeigt das Widget ihren Titel und die vergangene Zeit. Ein Klick auf den Titel öffnet den Eintrag, **Zeiterfassung stoppen** (das Stopp-Symbol) hält sie an.
- **Worauf buchen?** {since=0.13.5}: Bis zu drei Vorschläge startest du mit einem Klick – was gerade geplant ist (**Jetzt**: ein Eintrag, dessen Zeitraum jetzt läuft oder dessen Uhrzeit vor Kurzem war), was heute als Nächstes kommt (mit Uhrzeit, ganztägige danach) und worauf du zuletzt gebucht hast (**Zuletzt**). Geplant ist, was heute im Datum des Kalenders oder der Timeline der Datenbank steht (sonst ihrer ersten Datumseigenschaft); erledigte Einträge fallen weg. Für alles andere öffnet **Worauf buchen?** eine Suche über die Einträge. Angeboten werden nur Einträge dieses Arbeitsbereichs aus Datenbanken mit Zeiterfassung, die du bearbeiten und deren Zeiterfassung du ändern darfst. Es läuft immer nur eine Zeiterfassung: Startest du eine neue, endet die alte, und ein Hinweis nennt beide.
- **Heute · Diese Woche**: Unten stehen deine erfassten Stunden von heute und dieser Woche (Montag bis heute, in deiner Zeitzone) – aus allen deinen Zeiterfassungen, eine laufende eingerechnet. Eine Sitzung über Mitternacht zählt für beide Tage.

Läuft eine Zeiterfassung, bucht eine neu gestartete Fokuszeit auf denselben Eintrag – das Widget sagt es unter den Knöpfen – und die Zeiterfassung endet mit der Fokuszeit. {since=0.13.5} Ohne laufende Zeiterfassung erfasst die Fokuszeit keine Zeit: In die Stunden geht nur ein, was über eine Zeiterfassung läuft.
