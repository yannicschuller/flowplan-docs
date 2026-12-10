---
keywords: Aufgabe, To-do, Checkliste, abhaken, zuweisen, fällig, Meine Aufgaben, wiederkehrend, wiederholen, Erinnerung, erinnern
---

# Aufgaben in Dokumenten

Aufgaben mitten im Text: abhaken, einer Person zuweisen, mit Fälligkeitsdatum versehen und mit fünf Status wie in Obsidian.

## Aufgaben mit Person und Datum

Eine Aufgabe (`/todo` oder `[]` + Leerzeichen) gibst du jemandem, indem du in ihrer Zeile `@` tippst – oben stehen die Personen, du zuerst. Die Person erscheint wie in Datenbanken als Profilbild vor dem Datum; ein Klick darauf bietet **Zuweisung entfernen**. {since=0.14.0} Sie bekommt eine Benachrichtigung und findet die Aufgabe unter **Meine Aufgaben**. Ältere Aufgaben mit `@Anna` im Text bleiben Anna zugewiesen. Ein Datum setzt du, während der Cursor in der Aufgabe steht, mit dem Kalender-Knopf in der Werkzeugleiste oder über das Textmenü (Text markieren oder Rechtsklick → **Fälligkeit**). Das Datum erscheint als Chip rechts in der Zeile (heute hervorgehoben, überfällig rot); ein Klick darauf ändert es oder entfernt es mit **Datum entfernen**. Eine neue Aufgabe per <kbd>Enter</kbd> beginnt ohne Datum.

**Datum beim Schreiben:** {since=0.14.0} Endet eine Aufgabe mit einem Datum – „Bericht morgen“, „in 3 Tagen“, „jeden Montag“ –, schlägt ein Chip es vor: <kbd>Enter</kbd>, <kbd>Tab</kbd> oder ein Klick setzen die Fälligkeit (oder Wiederholung) und nehmen die Wörter aus dem Text, <kbd>Esc</kbd> lässt sie stehen. Es gelten die Wörter von **Aufgabe hinzufügen …**, ohne Uhrzeit.

**Meine Aufgaben** zeigt alles in einer Liste, nach Fälligkeit gruppiert (Überfällig, Heute, Nächste 7 Tage, Später, Ohne Datum): Aufgaben aus Dokumenten, Journalen und deiner Seite „Aufgaben“ sowie Einträge aus Datenbanken, die einen Status oder ein Erledigt-Häkchen haben. Einträge von Datenbanken ohne so ein Feld (z. B. Kontakte) sind keine Aufgaben. {since=0.9.8} Darunter folgen unter **Aus anderen Arbeitsbereichen** die übrigen, je Arbeitsbereich; ein Klick auf die Seite wechselt dorthin. Abhaken und Datum ändern wirkt direkt im Dokument, auch bei anderen, die es gerade geöffnet haben. Am Fälligkeitstag kommt morgens eine Erinnerung; die Zahl neben „Meine Aufgaben“ zeigt, wie viele heute fällig oder überfällig sind.

**Alle Arbeitsbereiche:** Bist du in mehreren Arbeitsbereichen, zeigt **Alle Arbeitsbereiche** (unter **Filter**) die Aufgaben und Einträge aller in einer Liste, nach Fälligkeit gruppiert. Jede Aufgabe trägt ein Etikett mit ihrem Arbeitsbereich, die Arbeitsbereich-Chips grenzen die Liste ein, und ein Klick öffnet die Aufgabe in ihrem Arbeitsbereich. Mit **Board** statt **Liste** werden die Fälligkeiten zu Spalten; zieh eine Karte in eine andere Spalte oder nimm **Verschieben nach …** (auf dem Handy der Weg): Heute → heute, Nächste 7 Tage → morgen, Später → in 8 Tagen, Ohne Datum → kein Datum. Auf **Überfällig** lässt sich nichts ablegen. Einträge lassen sich nur verschieben, wenn du die Fälligkeit ihrer Datenbank bearbeiten darfst. Deine Wahl bleibt auf diesem Gerät. {since=0.12.0}

**In der Liste verschieben:** {since=0.13.2} Auch in der **Liste** ziehst du eine Aufgabe oder einen Eintrag mit der Maus in eine andere Gruppe – an der Zeile oder am Griff `⋮⋮`, der beim Darüberfahren erscheint. Das Datum folgt den Regeln des Boards; innerhalb einer Gruppe ändert sich nichts (sie ist nach Datum sortiert), **Überfällig** und **Erledigt** nehmen nichts an. Mit der Tastatur und auf dem Handy nimmst du **Verschieben nach …** am Ende der Zeile.

**Menü einer Aufgabe:** {since=0.13.2} Ein Rechtsklick auf eine Aufgabe in Liste oder Board (++Umschalt+F10++ mit der Tastatur, auf dem Handy lange drücken): Eine Aufgabe aus einem Dokument bietet die [Status](#status-einer-aufgabe) des Editors, ein Eintrag seine Status-Optionen. Dazu **Verschieben nach …**, **Öffnen** und **Aufgabe löschen** (samt Unteraufgaben) bzw. **In den Papierkorb** – beides mit **Rückgängig**. Mit Leserechten steht nur **Öffnen** da.

**Suchen:** {since=0.13.2} **Suchen …** neben **Filter** zeigt in Liste und Board nur, was alle eingegebenen Wörter im Titel oder im Namen der Seite oder Datenbank hat. `/` springt ins Feld, `Esc` leert es; auf dem Handy öffnet es die Lupe.

**Schon offen?** {since=0.13.2} Beim Tippen in **Aufgabe hinzufügen …** zeigt eine Liste darunter bis zu fünf ähnliche offene Aufgaben. Ein Klick oder `↓` und `Enter` zeigt sie in der Liste; `Enter` allein legt die neue an.

**Oben** {since=0.12.1} stehen nur **Aufgabe hinzufügen …**, **Filter**, **Suchen …** und **Liste / Board**. **Filter (2)** zeigt, wie viele Filter gesetzt sind; darin liegen Arbeitsbereiche (**Dieser Arbeitsbereich** oder **Alle Arbeitsbereiche**), Quelle, Person, Fälligkeit, **Erledigte zeigen**, Aufgaben ohne Person aus deinen Seiten, Datenbank, Suche und **Als Ansicht speichern**. Gesetzte Filter stehen als Chips unter der Zeile, etwa „Fällig: Heute ×“; ein Klick entfernt einen, **Zurücksetzen** alle.

**Eigenschaften von Einträgen:** {since=0.13.0} Einträge aus Datenbanken zeigen unter ihrem Titel – in der Liste und auf den Karten im Board – die Eigenschaften, die die Karten im Board ihrer Datenbank zeigen: etwa einen Typ wie „REV“ in seiner Farbe, Tags, das verknüpfte Projekt als Link, Personen, Daten, Zahlen und Häkchen. Mit **Eigenschaften** neben **Filter** wählst du je Datenbank selbst, welche erscheinen; **Wie im Board** nimmt wieder die des Boards. Die Wahl gilt nur für dich, auf allen Geräten. Formeln, Rollups, Dateien und Checklisten erscheinen hier nicht.

**Aufgaben ohne @Name:** Eine Aufgabe ohne Person erscheint unter **Meine Aufgaben**, wenn sie in einem Tag deines Journals steht, auf deiner Seite **Aufgaben** oder – mit Datum – in einer Seite, die du angelegt hast. Mit dem Schalter **Auch Aufgaben ohne Person aus meinen Seiten** unter **Filter** kommen alle offenen Aufgaben ohne Person aus deinen Seiten dazu, auch ohne Datum. Er ist anfangs aus und gilt für dich auf allen Geräten. {since=0.11.5}

**Eigene Aufgaben ohne Dokument:** **Aufgabe hinzufügen …** oben in **Meine Aufgaben** legt mit <kbd>Enter</kbd> eine Aufgabe auf deiner eigenen Seite **Aufgaben** an, die Flowplan beim ersten Mal in deinem privaten Bereich des Arbeitsbereichs anlegt (hast du noch keinen, entsteht ein privater Bereich „Privat“). Die Kurzschreibweise der Schnellerfassung gilt auch hier: „Steuer abgeben morgen“ oder „Zahnarzt anrufen Freitag“ setzen das Datum. Ein 📅-Chip zeigt es schon beim Tippen. {since=0.14.1} `@Name` vergibt die Aufgabe nur an jemanden, der die Seite öffnen kann – deine Seite ist privat, deshalb bleibt der Name sonst im Text, mit einem Hinweis warum; Aufgaben für andere schreibst du in ein Dokument, das ihr beide seht. Die Seite ist eine normale Seite, die du in der Seitenleiste findest, umbenennst oder verschiebst. Gäste und Mitglieder mit Leserechten sehen das Feld nicht.

**Wohin neue Aufgaben gehen:** Der Knopf am Ende von **Aufgabe hinzufügen …** wählt deine Seite **Aufgaben** oder eine Aufgaben-Datenbank (mit Status oder Erledigt-Häkchen), in der du Einträge anlegen darfst. Die Aufgabe wird dann ein Eintrag wie bei **Aufgaben in Datenbank verschieben …**: Text → Titel, Datum → Fälligkeit, `@Name` → Person (wenn sie die Datenbank öffnen kann), dazu `#Tag` und `!Priorität`; ohne `@Name` stehst du dort, der Status bekommt den ersten offenen Wert. Liegt die Datenbank im Papierkorb, darfst du dort nichts anlegen oder fehlt der Status, landet die Aufgabe auf deiner Seite **Aufgaben**, mit Hinweis. Die Wahl gilt je Arbeitsbereich, nur für dich, auch für die Schnellerfassung und die Widgets der Apps. {since=0.11.5} <kbd>Tab</kbd> im Feld öffnet wie in der [Schnellerfassung](/desktop-capture) die Zielsuche: tippen filtert, ++↑ ↓++ wählt, <kbd>Enter</kbd> oder <kbd>Tab</kbd> übernimmt, <kbd>Esc</kbd> führt zurück; ++Alt ↑++ / <kbd>↓</kbd> wechselt direkt. {since=0.14.1}

**In den heutigen Journaltag:** {since=0.12.5} Im selben Knopf stehen auch die Journale, in die du schreiben darfst – als **Journal · heute**. Dann landet jede neue Aufgabe im heutigen Tag dieses Journals, nach deiner Zeitzone. Gibt es den Tag noch nicht, entsteht er wie beim Öffnen des Journals. Die Aufgabe bekommt das Datum aus dem Text („morgen“), sonst heute, und steht sofort in **Meine Aufgaben**. Ist das Journal per PIN gesperrt (noch nicht eingegeben), schreibgeschützt, im Papierkorb oder verschlüsselt, landet die Aufgabe auf deiner Seite **Aufgaben**, mit Hinweis – die Wahl bleibt.

**Filter** {since=0.9.8}: Unter **Filter** findest du

- **Quelle:** Alle, Dokumente oder Datenbanken.
- **Person:** **Mir zugewiesen** zeigt dir mit @ gegebene Aufgaben, deine eigenen, die aus deinen Journalen (auch ohne @Name und ohne Datum) und Einträge, in denen du in einer Personen-Eigenschaft stehst. **Alle** zeigt dazu jeden Eintrag, den du sehen kannst. **Eigene** zeigt nur deine Seite „Aufgaben“.
- **Fälligkeit:** Beliebig, Überfällig, Heute, Nächste 7 Tage, Mit Datum oder Ohne Datum. „Heute“ und „Nächste 7 Tage“ enthalten auch alles Überfällige.
- **Erledigte zeigen.**

Flowplan merkt sich die Filter auf diesem Gerät. Datenbank-Auswahl, Suche und **Als Ansicht speichern** stehen dort unter **Nur Datenbanken:** und gelten nur für Einträge; gespeicherte Ansichten stehen als Chips über der Liste. Einträge hakst du direkt in der Liste ab. {since=0.9.8} **Seite „Aufgaben“ öffnen** (unter **Filter**) springt zur Seite.

**Neue Aufgaben:** Gibt dir jemand eine Aufgabe, steht neben „Meine Aufgaben“ in der Seitenleiste eine blaue Zahl (auf dem Handy auf **Navigation**), bis du „Meine Aufgaben“ öffnest; dort tragen die neuen Aufgaben ein kleines **Neu**, solange die Ansicht offen ist. Die helle Zahl daneben zählt wie bisher, was heute fällig oder überfällig ist.

**Abhaken mit Klang:** {since=0.14.0} Hakst du unter **Meine Aufgaben** (Liste und Board) oder im Aufgaben-Widget der Startseite eine Aufgabe ab, hüpft das Kästchen kurz und ein kurzer, leiser Klang ertönt – nicht beim Zurücknehmen und nicht in Dokumenten oder Datenbanken. Den Klang schaltest du unter **Einstellungen → Benachrichtigungen → Ton** mit **Ton beim Abhaken von Aufgaben** ab; die Animation folgt deiner Einstellung **Animationen** und der „Bewegung reduzieren“ des Systems.

**Gruppen zuklappen:** {since=0.14.0} Ein Klick auf die Überschrift einer Gruppe klappt sie zu und wieder auf; die Anzahl bleibt sichtbar. Das gilt auf allen deinen Geräten.

**Titel bearbeiten:** {since=0.14.0} Ein Doppelklick auf einen Titel macht ihn bearbeitbar – `Enter` speichert, `Esc` bricht ab. Auf dem Handy: **Titel bearbeiten** im Menü der Aufgabe. Aufgaben ändern ihre Zeile im Dokument, Einträge ihren Titel – nur wo du bearbeiten darfst.

**In eine andere Seite verschieben:** {since=0.14.0} Ein Klick oder Rechtsklick auf die Seite einer Aufgabe – oder **In Seite verschieben …** im Menü – verschiebt sie mit Status, Datum, Person und Unteraufgaben in ein anderes Dokument oder wird zum Eintrag einer Aufgaben-Datenbank; Einträge werden zur Aufgabe in einem Dokument. **Rückgängig** holt sie zurück.

**Mehrere auf einmal:** {since=0.14.0} ++Strg/⌘++-Klick wählt Aufgaben aus, ++Umschalt++-Klick einen Bereich; auf dem Handy **Auswählen** im Menü einer Aufgabe. Die Leiste darunter setzt die Fälligkeit, hakt ab, verschiebt oder löscht alle; ziehst du eine, wandern alle mit. Gesperrtes wird übersprungen; **Rückgängig** nimmt alles zurück.

## Status einer Aufgabe

Eine Aufgabe hat einen von fünf Status, wie in Obsidian: **Offen** `[ ]`, **In Arbeit** `[/]` (halb gefülltes Kästchen), **Erledigt** `[x]`, **Abgebrochen** `[-]` (graues Kästchen mit ×, durchgestrichen) und **Verschoben** `[>]` (Kästchen mit →).

- Ein Klick auf das Kästchen hakt die Aufgabe wie bisher ab oder öffnet sie wieder; eine Aufgabe **in Arbeit** wird mit einem Klick erledigt.
- **Rechtsklick** auf das Kästchen (auf Tablet und Handy: **lange drücken**) öffnet ein kleines Menü mit allen fünf Status.
- ++⌘/Strg L++ macht aus der Zeile mit dem Cursor eine Aufgabe; auf einer Aufgabe wechselt es den Status: offen → in Arbeit → erledigt → offen. Abgebrochene und verschobene Aufgaben werden wieder offen. Sind mehrere Zeilen markiert, bekommen alle den nächsten Status der ersten. In einer Aufzählung oder nummerierten Liste wird nur die Zeile zur Aufgabe; die Liste wird dort geteilt.
- **Ganze Checkliste zurücksetzen** {since=0.9.8}: Im [Blockmenü](/blocks#blockmenue) einer Aufgabe (Griff `⋮⋮`, auf dem Handy erst die Aufgabe antippen) setzt **Alle als offen markieren** alle Aufgaben dieser Liste samt Unteraufgaben auf **Offen** – praktisch für Packlisten, die du immer wieder brauchst. **Alle abhaken** macht alle erledigt, abgebrochene bleiben abgebrochen. Ein Rückgängig holt den vorigen Stand zurück. Mit [mehreren ausgewählten Blöcken](/blocks#mehrere-bloecke-auswaehlen) (auf Touch-Geräten über **Mehrere auswählen**) gilt es nur für die gewählten Aufgaben; am Computer stehen beide Einträge auch im Rechtsklick-Menü einer Checkliste.
- **In Arbeit** und **Verschoben** zählen als offen: Sie stehen unter **Meine Aufgaben** (mit ihrem Status), in den Widgets der App, bekommen die Erinnerung am Fälligkeitstag und ziehen im Journal auf den nächsten Tag um. **Abgebrochen** zählt als abgeschlossen, aber nicht als erledigt: Die Aufgabe verschwindet aus „Meine Aufgaben“, zieht nicht um und erscheint im Rückblick des Journals nicht bei den erledigten Aufgaben.
- Abhaken unter **Meine Aufgaben** oder in einem Widget macht eine Aufgabe in Arbeit zu einer erledigten.
- Ältere Apps und Desktop-Versionen zeigen die Status als abgehakt (erledigt, abgebrochen) oder offen (alle anderen).

## Wiederkehrende Aufgaben {since=0.13.0}

Eine Aufgabe kann sich wiederholen: Klick auf ihren Datums-Chip (oder den Kalender-Knopf in der Werkzeugleiste) und wähle unter **🔁** **Täglich**, **Werktags (Mo–Fr)**, **Wöchentlich**, **Monatlich** oder **Jährlich**. **alle** setzt den Abstand (alle 2 Wochen, alle 3 Tage); eine wöchentliche Regel nimmt die Tage (Mo, Di …), eine monatliche den Tag ihres Datums oder **am letzten Tag** (31. Januar → 28./29. Februar → 31. März). Eine Aufgabe ohne Datum bekommt ihren ersten Tag. Der Chip zeigt dann 🔁, sein Tooltip die Regel.

Hakst du eine wiederkehrende Aufgabe ab, bleibt sie erledigt, und direkt darunter erscheint die nächste – gleicher Text und Unteraufgaben, offen, mit dem nächsten Fälligkeitsdatum. Die Regel wandert zur neuen Aufgabe, Ab- und wieder Anhaken der alten legt also nichts nach. Das nächste Datum rechnet ab der Fälligkeit (wöchentlich, fällig Montag, erledigt Mittwoch: nächster Montag); mit **Ab Erledigung rechnen** ab dem Tag, an dem du sie abgehakt hast. Ein Rückgängig nimmt beides zurück. Ebenso unter **Meine Aufgaben**, in einem Widget oder aus einer Benachrichtigung; **Meine Aufgaben** zeigt die neue sofort, mit einem kleinen 🔁. Eine abgebrochene wiederkehrende Aufgabe legt keine nächste an.

**Unter Meine Aufgaben:** {since=0.14.0} **Wiederholen …** im Menü einer Aufgabe setzt, ändert oder entfernt die Regel; Einträge bekommen ihre [Wiederholung](/databases#wiederkehrende-aufgaben) auf der Fälligkeit.

**Beim Hinzufügen** unter **Meine Aufgaben** kann die Regel im Text stehen: „Müll rausbringen jeden Montag“, „Miete monatlich am letzten Tag“, „Blumen gießen alle 3 Tage nach Erledigung“, „Zeiten erfassen werktags“ – auch auf Englisch („every monday“, „every weekday“) und Französisch („chaque lundi“). Die Wörter verschwinden aus dem Text; ohne Datum ist die Aufgabe am ersten Tag der Regel fällig. Ein 🔁-Chip zeigt sie schon beim Tippen. {since=0.14.0} In einer Aufgaben-Datenbank bekommt der Eintrag stattdessen seine [Wiederholung](/databases#wiederkehrende-aufgaben) (Einträge rechnen immer ab ihrem Datum).

In Markdown steht eine Regel wie bei Obsidian Tasks vor dem Datum: `- [ ] Müll 🔁 every week on Monday 📅 2026-12-07`; beim Import bleibt sie erhalten.

## Erinnerungen an Seiten {since=0.13.0}

**⋯ → Erinnern …** im Menü einer Seite (bei einem Eintrag in seinem Menü **⋯** oder im Rechtsklick-Menü der Tabelle) erinnert dich zu einer Zeit deiner Wahl an die Seite: **In 1 Stunde**, **Morgen, 9:00**, **Nächsten Montag, 9:00** oder **Eigene Zeit …** mit Datum und Uhrzeit, in der Zeitzone deines Geräts. Eine Notiz ist optional und steht in der Erinnerung. Zu dieser Minute kommt eine Benachrichtigung der Art **Seiten-Erinnerungen** – im Posteingang, als Push und per E-Mail, wie unter [Benachrichtigungen](/notifications) eingestellt; ein Klick öffnet die Seite.

Erinnerungen gehören nur dir: Niemand sonst sieht sie, und sie stehen nicht in der Aktivität der Seite. **Meine Erinnerungen** oben in **Meine Aufgaben** listet deine offenen, die nächste zuerst – Zeit oder Notiz ändern, Seite öffnen oder löschen. Erinnerungen setzen darf, wer die Seite lesen kann. Ohne Leserecht zu der Zeit oder mit der Seite im Papierkorb verfällt sie ungesehen; Erinnerungen an [archivierte Seiten](/archive-and-upkeep) kommen weiter an. Wird die Seite endgültig gelöscht, gehen sie mit.

**Erinnerung an eine Aufgabe:** {since=0.14.0} Die Glocke am Ende einer Zeile in **Meine Aufgaben** (auf dem Handy im Menü der Aufgabe) erinnert zur Fälligkeit, 10 Min., 1 Std. oder 1 Tag vorher oder zu einer eigenen Zeit; ohne Uhrzeit gilt 9:00. In **Aufgabe hinzufügen …** erinnert ein einzelnes `!` zur Fälligkeit (`Meeting morgen 09:00 !`), `!30m`, `!1h` oder `!1d` so lange vorher. {since=0.14.1} Hakst du eine Aufgabe vorher ab – auch einen Eintrag per Status oder Häkchen –, kommt ihre Erinnerung nicht; sie bleibt, durchgestrichen („Erledigt – Erinnerung pausiert“), bis die Aufgabe wieder offen ist. Wiederkehrende geben sie an die nächste weiter.

## Aufgaben in eine Datenbank verschieben {since=0.11.1}

Wird ein Dokument mit vielen Aufgaben zu voll, verschiebst du sie in eine Aufgaben-Datenbank: **⋯** → **Aufgaben in Datenbank verschieben …** (nur bei Dokumenten mit Aufgaben, die du bearbeiten darfst). Wähle eine Datenbank, in der du Einträge anlegen darfst, und ordne die Felder zu:

- Der Text der Aufgabe wird zum Titel, weitere Absätze darunter zum Inhalt des Eintrags.
- **Erledigt** kommt in einen Status (du wählst die Option für erledigte und für offene Aufgaben) oder in ein Häkchen. Abgebrochene Aufgaben zählen als erledigt, „In Arbeit“ und „Verschoben“ als offen.
- Das Fälligkeitsdatum kommt in eine Datums-, die erwähnte Person in eine Personen-Eigenschaft. Standardwerte der Datenbank gelten für alles Übrige.
- Unteraufgaben werden eigene Einträge – mit ihrer übergeordneten Aufgabe verknüpft, wenn die Datenbank eine Eigenschaft für übergeordnete Einträge hat.

Im Dokument ersetzt Flowplan jede Aufgabe durch einen Link auf ihren Eintrag; du kannst sie stattdessen entfernen oder unverändert lassen. **Rückgängig** in der Meldung holt die Aufgaben zurück und legt die neuen Einträge in den Papierkorb. In verschlüsselten Bereichen geht das nicht, weil der Server ihren Inhalt nicht lesen kann.
