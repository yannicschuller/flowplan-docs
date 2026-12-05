---
keywords: Datenbank, Tabelle, Einträge, Notion-Datenbank, Airtable, wiederkehrend, Erinnerung
---

# Datenbanken

Eine Datenbank ist eine Sammlung von Einträgen mit Eigenschaften. Dieselben Einträge lassen sich als Tabelle, Board, Kalender, Timeline, Galerie, Liste, Feed, Diagramm oder Formular zeigen.

![Eine Roadmap-Datenbank als Board: Ansichten Tabelle, Board, Kalender und Zeitleiste, darunter Filter, Sortierung und Gruppierung nach Status und die Spalten Backlog, Planned, In progress und Done mit Karten, die Person, Priorität, Team und Datum zeigen](/screenshots/database-light.webp "Eine Datenbank in der Board-Ansicht, gruppiert nach Status.")

**Mehr zum Thema:** [Eigenschaften von Datenbanken](/database-properties)

## Datenbank anlegen

**Neue Seite → Datenbank** zeigt gleich darunter die **Art** als eine Zeile zum Wählen, darunter die Eigenschaften der gewählten:

| Art | Eigenschaften | Erste Ansicht |
| --- | --- | --- |
| **Aufgaben** | Aufgabe, Status, Priorität, Fällig am, Verantwortlich, Tags | Tabelle „Alle Aufgaben“, dazu Board, Kalender, Timeline … |
| **Dokumente** | Titel, Tags, Erstellt, Bearbeitet | Liste „Alle Dokumente“ (zuletzt bearbeitet oben), Galerie, Tabelle; Einträge öffnen als ganze Seite, leere Eigenschaften sind ausgeblendet |
| **Kontakte** | Name, Vorname, Nachname, Firma, Position, E-Mail, Telefon, Mobil, Straße, PLZ, Ort, Land, Geburtstag, Tags | Liste „Alle Kontakte“ (nach Nachname), Tabelle, Kalender „Geburtstage“, Galerie; Einträge öffnen als Profilseite mit Kontaktkarte – siehe [Kontakte](/contacts) |
| **Leer** | nur ein Titel | Tabelle |

Darunter stehen **Deine Vorlagen**: gespeicherte Datenbank-Vorlagen, etwa eine eigene „Notizen (PARA)“-Datenbank mit Relationen und Ansichten. Die letzte Wahl merkt sich das Gerät. Alternativ eine [Vorlage](/templates) verwenden, etwa „Aufgaben“ oder „Projekte“, oder mit einer CSV- oder Excel-Datei beginnen (siehe [Dateien als eigene Seiten hochladen](/media-and-files#dateien-als-eigene-seiten-hochladen) und [Import, Export und Versionen](/import-export-versions)).

## Einträge

- **Neu** unten in der Tabelle oder oben rechts legt einen Eintrag an und öffnet ihn mit markiertem Titel – einfach lostippen, <kbd>Enter</kbd> speichert. Der Eintrag öffnet sofort, noch während der Server ihn anlegt; was du gleich eintippst, wird gespeichert, sobald er da ist. {since=0.12.1}
- **Bearbeiten:** In der Tabelle speichert <kbd>Enter</kbd> auch Zahlen; ein Doppelklick auf eine Mehrfachauswahl öffnet sie nur, ohne eine Option anzuhaken. <kbd>Esc</kbd> schließt einen geöffneten Eintrag – was du in Titel oder Eigenschaften getippt hast, bleibt gespeichert.
- **Datum in der Tabelle:** Ein Klick auf die Zelle öffnet das Datum in einem Feld daneben – mit **+ Uhrzeit**, **Datum entfernen** und der Zeitzone, auch in schmalen Spalten. <kbd>Enter</kbd> speichert und schließt, <kbd>Esc</kbd> schließt ohne zu speichern, <kbd>Tab</kbd> speichert und geht weiter; ein Klick daneben speichert ebenfalls. {since=0.12.1}
- Ein Klick auf den Titel öffnet den Eintrag als Seite: oben der Titel zum direkten Bearbeiten, darunter die Eigenschaften, darunter ein vollständiges Dokument mit demselben Editor wie jede andere Seite – samt Kommentaren, Versionsverlauf und gemeinsamer Bearbeitung.
- **Einträge öffnen als** (Regler oben im Eintrag → Layout, für alle Einträge der Datenbank; eine Ansicht kann es unter **Ansicht konfigurieren** anders festlegen): **Seitenleiste** rechts neben der Ansicht, **Mittig** als Dialog über der Ansicht (die Voreinstellung) oder **Ganze Seite** – dann füllt der Eintrag den Inhaltsbereich neben der Seitenleiste wie jede Seite, ohne Datenbank dahinter.
- **Seitenleiste daneben** {since=0.11.0}: In einer Timeline legt sie sich neben die Ansicht, die schmaler wird und anklickbar bleibt – ein anderer Balken wechselt den Eintrag, <kbd>↑</kbd>/<kbd>↓</kbd> blättern durch die Ansicht, <kbd>Esc</kbd> schließt. Die Breite ziehst du am linken Rand (das Gerät merkt sie sich). Tabellen, Boards und Listen stellst du unter **Ansicht konfigurieren → Seitenleiste** auf **Daneben** oder **Darüber**. Unter 1000 Pixel Breite öffnet sich der Eintrag als Seite.
- **Reihenfolge der Eigenschaften** {since=0.9.8}: Wer die Struktur der Datenbank ändern darf, sortiert die Eigenschaften im geöffneten Eintrag um – am Griff (`⋮⋮`) ziehen, oder den Griff antippen bzw. anklicken für **An den Anfang**, **Nach oben**, **Nach unten** und **Ans Ende** (mit der Tastatur auch ++⌥ ↑/↓++ auf dem Griff). Die Reihenfolge gilt für alle Einträge und alle, auch geteilt, gedruckt und exportiert. Ansichten behalten ihre eigene Spaltenreihenfolge; neue Eigenschaften kommen ans Ende.
- **Als Seite öffnen** (Pfeile oben im Eintrag) zeigt einen Eintrag einmalig als ganze Seite, mit ++⌘/Strg++-Klick oder mittlerer Maustaste in einem neuen Tab. Zurück führen der Pfad in der Kopfzeile, die Zurück-Taste oder die Pfeile.
- Oben rechts im Eintrag außerdem: der Stern für die Favoriten (in der Seitenleiste öffnet ein Favorit den Eintrag als ganze Seite), **Link kopieren** für die Adresse des Eintrags, **Teilen** für Links und die Veröffentlichung nur dieses Eintrags ([Einzelne Einträge teilen](/sharing#einzelne-eintraege-teilen)), das Schloss für die Rechte des Eintrags und die Regler für das Layout aller Einträge. **Symbol** (Emoji, Symbolbibliothek in zehn Farben {since=0.12.4} oder Bild) und **Cover** erscheinen, wenn der Mauszeiger über dem Titel steht.
- **Lesemodus** (Buch-Symbol oben im Eintrag oder ++⌘ ⌥ E++) öffnet den Text eines Eintrags nur zum Lesen, wie bei Seiten; das Gerät merkt es sich pro Eintrag. Als ganze Seite geöffnet, nutzt **Volle Breite** den ganzen Bildschirm – die Eigenschaften bleiben lesbar schmal, der Text bekommt die Breite.
- Ein geöffneter Eintrag hat seine eigene Adresse (`/#page=<Datenbank>&row=<Eintrag>`, als ganze Seite mit `&full=1`). Sie lässt sich teilen, als Lesezeichen speichern oder per `@` in Texten verlinken; Zurück und Vorwärts im Browser führen zwischen Datenbank, Dialog und ganzer Seite hin und her. Unter den Eigenschaften zeigt **Verknüpft von**, welche Einträge per Relation und welche Seiten und Einträge per Link im Text auf ihn verweisen.
- **Datensatzvorlagen** geben neuen Einträgen Eigenschaften und Inhalt vor. Eine Vorlage kann Standard für neue Einträge sein.
- Mehrere Einträge auswählen (Kästchen links) und gemeinsam bearbeiten, duplizieren oder löschen – bis zu 500 auf einmal. Vorher sichert Flowplan einen Stand, der sich über den Versionsverlauf wiederherstellen lässt.
- Gelöschte Einträge liegen im Papierkorb der Datenbank und lassen sich zurückholen – mit ihren Versionen, den Kommentaren von Besuchern über einen Freigabelink und den Reaktionen auf Kommentare. Wurde ein beidseitig verknüpfter Eintrag inzwischen gelöscht, klappt das trotzdem; nur diese Verknüpfung fällt weg. Gleich nach dem Löschen geht das schneller: **Rückgängig** im Hinweis unten (oder ++⌘ Z++, solange er sichtbar ist). Ebenso lassen sich eine gemeinsame Bearbeitung mehrerer Einträge, ein in eine andere Spalte gezogener Eintrag, ein entferntes Datum und eine gelöschte Eigenschaft zurücknehmen.

### Unterseiten eines Eintrags

Ein Eintrag kann eigene Seiten enthalten – etwa Gesprächsnotizen, eine Spezifikation und Flussdiagramme unter einer Anforderung:

- **Unterseite hinzufügen** unter dem Dokument des Eintrags (im Dialog und als ganze Seite) legt eine Seite unter dem Eintrag an und öffnet sie. Darüber stehen seine **Unterseiten**.
- **Layout anpassen → Position der Unterseiten** {since=0.11.4}: **Über dem Inhalt** zeigt sie direkt unter den Eigenschaften, vor dem Dokument – überall, auch geteilt; ohne Unterseiten steht dort nur **Unterseite hinzufügen**.
- Vorhandene Seiten kommen per **Seitenaktionen → Verschieben** dorthin (Datenbank als übergeordnete Seite, dann **Unter Eintrag** wählen) oder per Drag and Drop auf die Unterseiten des Eintrags oder auf den Eintrag in der Seitenleiste. Mehrere ausgewählte Seiten lassen sich auf einen Eintrag verschieben, der schon Unterseiten hat.
- In der **Seitenleiste** erscheinen unter der aufgeklappten Datenbank die Einträge, die Unterseiten haben, mit ihren Unterseiten; die übrigen Einträge bleiben in der Datenbank. Der Pfad in der Kopfzeile zeigt Datenbank → Eintrag → Unterseite.
- Unterseiten folgen den **Rechten des Eintrags**: Wer einen privaten Eintrag nicht sieht, sieht auch seine Unterseiten nicht; ein schreibgeschützter Eintrag macht sie für Bearbeitende schreibgeschützt. Anlegen und Hineinverschieben braucht Bearbeitungsrechte am Eintrag.
- **Löschen** des Eintrags verschiebt seine Unterseiten mit in den Papierkorb; **Wiederherstellen** holt sie zurück, endgültiges Löschen entfernt sie. **Verschieben nach …** in eine andere Datenbank nimmt sie mit; **In Seite umwandeln** macht sie zu Unterseiten der neuen Seite. **Duplizieren** und **Kopieren nach …** kopieren nur den Eintrag selbst; eine Kopie der ganzen Datenbank enthält die Unterseiten.
- Ersatzseiten aus einer früheren Notion-Übernahme: ihre Unterseiten unter den Eintrag verschieben, dann die Seite löschen.

### Seite in eine Datenbank verschieben

**Seitenaktionen → In Datenbank verschieben …** macht aus einer Seite einen Eintrag einer Datenbank, in die du schreiben darfst. Ziehst du eine Seite aus der Seitenleiste auf eine Datenbankansicht (Tabelle, Board, Liste, Galerie) oder auf die Datenbank in der Seitenleiste, öffnet sich derselbe Dialog mit dieser Datenbank. {since=0.13.2} Verschoben wird erst nach deiner Bestätigung; der Dialog nennt vorher, was sich ändert.

- **Dokumente:** Titel, Symbol und Cover werden die des Eintrags, der Inhalt sein Dokument; Dateien und Bilder bleiben dieselben (sie gehören dann zur Datenbank).
- **Dateiseiten** (ein Bild, PDF oder eine andere Datei, als Seite hochgeladen) {since=0.13.2}: Die Datei kommt in eine Eigenschaft **Dateien** der Datenbank und behält ihre Kennung und ihren Inhalt. Gibt es mehrere Dateien-Eigenschaften, wählst du eine; gibt es keine, legt **Dateien-Eigenschaft anlegen** eine an, sofern du die Eigenschaften der Datenbank ändern darfst.
- **Whiteboards, Notizbücher, Journale, Dashboards und Workflows** {since=0.13.2} bleiben Seiten: Ein neuer Eintrag mit demselben Titel und Symbol bekommt sie als [Unterseiten](#unterseiten-eines-eintrags), im Bereich der Datenbank. Eine Datenbank lässt sich nicht in eine Datenbank verschieben.
- Die Tags der Seite kommen in die (erste) Mehrfachauswahl der Datenbank mit den [Tags des Arbeitsbereichs](/database-properties#mehrfachauswahl-mit-den-tags-des-arbeitsbereichs), sofern du sie ändern darfst. Kommentare, Textkommentare, Aufgaben und Versionen ziehen mit, Favoriten werden Eintrags-Favoriten, und Links auf die Seite zeigen danach auf den Eintrag.
- Unterseiten werden [Unterseiten des Eintrags](#unterseiten-eines-eintrags); liegt die Datenbank in einem anderen Bereich, rücken sie eine Ebene nach oben und behalten die Rechte für Personen, die auf der Seite gesetzt waren.
- Freigaben nur dieser Seite (Rechte für Personen, Freigabelinks, Veröffentlichung) enden; der Eintrag folgt den Rechten der Datenbank und bekommt ihre Standardvorlage. Dokumente und Dateiseiten kommen in den Papierkorb.

**Mehrere Seiten auf einmal** {since=0.13.3}: Ziehst du mehrere ausgewählte Seiten auf eine Datenbank oder verschiebst du eine Auswahl **Als Einträge** in eine Datenbank, fasst ein Dialog zusammen, was sich für alle ändert. Seiten, die nicht gehen (ohne Bearbeitungsrecht, gesperrt, verschlüsselt, Datenbanken, Dateiseiten ohne Dateien-Eigenschaft), nennt er mit Grund; sie werden übersprungen, die übrigen verschoben.

### Dateien auf eine Datenbank ziehen {since=0.13.2}

Zieh Dateien von deinem Computer auf die freie Fläche einer Datenbankansicht: Jede Datei wird ein Eintrag mit dem Dateinamen (ohne Endung) als Titel, der Datei in der Dateien-Eigenschaft und der Standardvorlage. Gibt es mehrere Dateien-Eigenschaften oder keine, fragt Flowplan vorher wie oben. Unten zeigt ein Feld den Fortschritt, **Rückgängig** entfernt alle neuen Einträge wieder. Auf einen Eintrag, eine Zelle oder einen Text fallen gelassen, bleibt alles wie bisher; Ordner werden abgelehnt, Pakete wie Pages-Dokumente gezippt. Du brauchst das Recht, Einträge anzulegen; das geht am Computer, nicht auf dem Telefon.

### Eintrag in eine Seite umwandeln

Umgekehrt macht **In Seite umwandeln …** aus einem Eintrag wieder eine Dokumentseite – im Menü **…** oben im geöffneten Eintrag oder per Rechtsklick auf den Eintrag. Dafür brauchst du Bearbeitungsrechte am Eintrag und Schreibrechte am Zielort:

- Titel, Symbol und Cover werden zu Titel, Symbol und Cover der Seite, das Dokument des Eintrags zu ihrem Inhalt; Dateien und Bilder bleiben dieselben (sie gehören dann zur Seite).
- Die Eigenschaften bleiben als kurze Liste „Eigenschaft: Wert“ oben auf der Seite stehen (auch im Markdown-Export lesbar); im Dialog lassen sie sich stattdessen weglassen.
- Die Tags aus Mehrfachauswahlen mit den [Tags des Arbeitsbereichs](/database-properties#mehrfachauswahl-mit-den-tags-des-arbeitsbereichs) werden zu Tags der Seite.
- Kommentare, Textkommentare, Aufgaben und Versionen ziehen mit; Eintrags-Favoriten werden Seiten-Favoriten.
- Links auf den Eintrag in allen Seiten und Einträgen des Arbeitsbereichs zeigen danach auf die Seite – @-Links und Rückverweise funktionieren weiter.
- Die Seite landet dort, wo die Datenbank liegt, oder an einem anderen Ort deiner Wahl, und folgt dessen Rechten. Eigene Rechte des Eintrags und Relationen anderer Einträge auf ihn enden – der Dialog nennt sie vorher.
- Der Eintrag selbst kommt in den Papierkorb der Datenbank und lässt sich zurückholen.

### Einträge kopieren und verschieben

Ein **Rechtsklick** auf einen Eintrag – in Tabelle, Board, Liste, Galerie, Kalender oder Zeitleiste – öffnet sein Menü: **Öffnen**, **Duplizieren**, **Kopieren nach …**, **Verschieben nach …**, **In Seite umwandeln …** und **Löschen**. Sind mehrere Einträge ausgewählt, gilt das Menü für alle; in der Leiste der Auswahl steht dafür auch **Verschieben / kopieren nach …**.

**Einträge kopieren:** Wähle Einträge in der Tabelle aus und dann **Kopieren** in der Leiste der Auswahl (oder ++⌘/Strg C++, solange kein Text markiert ist). Sie kommen mit den sichtbaren Spalten als Kopfzeile und den Werten, wie die Tabelle sie zeigt, in die Zwischenablage: in Excel, Numbers oder Google Sheets eine Zelle je Wert, in einem Dokument eine Tabelle.

Im Dialog wählst du die Ziel-Datenbank desselben Arbeitsbereichs:

- **Kopieren** legt neue Einträge an – mit Eigenschaften, Inhalt, Symbol und Cover. Dateien und Bilder der Quell-Datenbank werden mitkopiert, die Kopie hängt also nicht an der Quelle. Kopiert werden nur Dateien, die zur Quell-Datenbank gehören, die du sehen darfst und die nicht im Papierkorb liegen; ein Verweis auf eine andere Datei bleibt ein Verweis und behält deren Berechtigungen.
- **Verschieben** nimmt den Eintrag selbst mit: Inhalt, Kommentare, Versionsverlauf, erfasste Zeiten und Git-Verknüpfungen bleiben erhalten. In der neuen Datenbank bekommt er die nächste Nummer (Ticket-ID).
- Eigenschaften werden **nach Namen** zugeordnet, der Titel immer zum Titel. Passende Typen werden umgewandelt (Text ↔ E-Mail, Auswahl ↔ Mehrfachauswahl, Zahl → Text …); fehlende Auswahloptionen kommen im Ziel dazu. **Fehlende Eigenschaften im Ziel anlegen** erstellt Eigenschaften, die das Ziel noch nicht hat.
- Berechnete Werte (Formeln, Rollups, Fortschritt, Erstellt/Geändert) entstehen im Ziel neu.

Schneller geht es per Ziehen: Einträge am Griff (mit der Maus auch an der Karte) **in eine Datenbank der Seitenleiste ziehen** verschiebt sie dorthin – die Zieldatenbank wird hervorgehoben –, mit gedrückter <kbd>Alt</kbd>-Taste beim Loslassen werden sie kopiert. Vorher sichert Flowplan einen Stand der Quelle.

## Große Datenbanken

Tabellen, Listen und Galerien zeigen zuerst 100 Einträge; beim Scrollen folgen die nächsten 100, Gruppen und Board-Spalten haben **Weitere anzeigen**. Suche, Filter, Sortierung und Spaltenberechnungen gelten trotzdem für alle Einträge, und auch Tausende Einträge öffnen sich in Sekundenbruchteilen.

## Filtern, sortieren, gruppieren

Jede Ansicht hat eigene Einstellungen:

- **Filter** mit UND/ODER-Gruppen, für Datumsfelder auch relative Zeiträume („diese Woche“, „letzte 30 Tage“), die sich täglich selbst aktualisieren.
- **Datum und Zeitzone:** Bei **Erstellt am**, **Bearbeitet am** und Datumsfeldern mit Uhrzeit vergleichen Filter den Tag in der Zeitzone des Filters (voreingestellt die deines Browsers, im Filter änderbar). Datumswerte ohne Uhrzeit bleiben Kalendertage. Bedingungen in Automationen rechnen genauso.
- **Sortierung** nach mehreren Eigenschaften. Personen, **Erstellt von**, **Bearbeitet von** und Sprints sortieren nach dem Namen, Relationen nach dem Titel des verknüpften Eintrags – so, wie die Tabelle sie zeigt.
- **Gruppierung** nach fast jeder Eigenschaft (nicht Dateien oder Checklisten), bis zu fünf Ebenen in Tabellen und Listen; Boards zeigen die zweite als Zeilen (Swimlanes).
- **Suche** innerhalb der Datenbank, auch in den Texten der Einträge.
- **Spaltenberechnungen** unter Tabellenspalten: Summe, Durchschnitt, Median, Minimum, Maximum, Anteile, früheste und späteste Daten und mehr.

## Wiederkehrende Einträge

Datumsfelder lassen sich täglich, wöchentlich, monatlich oder jährlich wiederholen. Kalender und Timeline zeigen die Wiederholungen; es bleibt ein einziger Eintrag. Eine einzelne Wiederholung lässt sich bei Bedarf als eigener Eintrag lösen.

### Wiederkehrende Aufgaben

Für Aufgaben, die jedes Mal einzeln abgehakt werden („Monatsabschluss“, „Server-Updates“), stellst du im Eintrag unter **Wiederkehrende Aufgabe** einen Rhythmus ein: täglich, wöchentlich (wahlweise an bestimmten Wochentagen, z. B. Mo, Mi, Fr), monatlich oder jährlich, jeweils alle N Tage, Wochen, Monate oder Jahre. Die Einstellung liest sich als ein Satz, etwa „Wöchentlich · alle 1 Wochen · Mo · gerechnet ab Fällig“. **Gerechnet ab** erscheint nur bei mehreren Datumseigenschaften und legt fest, von welchem Datum aus der nächste Eintrag weiterrechnet; darunter steht, wann er folgt. {since=0.9.8}

Sobald der Eintrag erledigt ist (Status oder Häkchen, siehe [Wann ist ein Eintrag erledigt?](/projects-and-tickets#wann-ist-ein-eintrag-erledigt)), legt Flowplan den nächsten Eintrag an: eine Kopie mit dem Status von vorher, das gewählte Datum auf dem nächsten Termin und alle anderen Datumsfelder um gleich viele Tage verschoben. Der Rhythmus wandert zum neuen Eintrag; wird der alte noch einmal geöffnet und erledigt, entsteht kein weiterer.

- Monatsenden werden gekappt, der Tag bleibt erhalten: 31. Januar → 28. Februar → 31. März.
- Der 29. Februar wird in Nicht-Schaltjahren zum 28. und in Schaltjahren wieder zum 29.

Neue Einträge zu festen Zeiten – unabhängig davon, ob der letzte erledigt ist – legen [geplante Automationen](/projects-and-tickets#geplante-automationen) an.

## Datums-Erinnerungen

Im Eintrag kann jede Person für jedes gefüllte Datumsfeld eine persönliche Erinnerung setzen – bei Uhrzeiten zum Termin oder 5 Minuten bis 1 Woche vorher, bei ganztägigen Daten am Tag oder 1, 2 bzw. 7 Tage vorher um 09:00. Erinnerungen kommen in den Posteingang und als Push-Nachricht; der Eintrag bleibt unverändert.

## Rechte pro Eintrag

Über das Rechte-Symbol oben im Eintrag lässt sich ein Eintrag über die Rechte der Datenbank hinaus einschränken:

- **Rechte wie Datenbank**: Standard.
- **Schreibgeschützter Eintrag**: nur die Verwaltenden (Seiteneigentümer und die Person, die den Eintrag angelegt hat) und ausdrücklich Freigegebene ändern ihn.
- **Privater Eintrag**: nur Verwaltende und Freigegebene sehen ihn – samt seinen Kommentaren, Aufgaben und Dateien (in Dateiliste, Suche, Mediathek, Kopien, Vorlagen und Sicherungen).

Freigaben an Personen oder Gruppen gehen nie über die Rolle an der Datenbankseite hinaus.

## Automationen und Workflows

Wiederkehrende Handgriffe einer Datenbank – Datum setzen, benachrichtigen, Vorlage anwenden – erledigen [Automationen](/projects-and-tickets#automationen) unter **… → Automationen**. Für längere Abläufe mit Verzweigungen, Warten, Freigaben, KI, E-Mails oder anderen Diensten gibt es [Workflows](/workflows); jede Regel lässt sich dorthin mit **Im Canvas öffnen** erweitern.
