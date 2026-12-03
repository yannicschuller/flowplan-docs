---
keywords: Unterbereich, Unterbereiche, Ordner, Bereich im Bereich, Wiki, Wiki-Startseite, Übersichtsseite, angeheftet, eigene Rechte, Zugriff, Gruppen, Abteilung, Handbuch
---

# Unterbereiche

Unterbereiche sind Ordner in einem Bereich: mit eigenen Seiten, eigenen Unterbereichen, einer Übersichtsseite und auf Wunsch eigenen Rechten.

**Mehr zum Thema:** [Seiten und Bereiche](/pages-and-spaces) · [Arbeitsbereiche und Rechte](/workspaces-and-permissions)

## Unterbereich anlegen {since=0.13.0}

Am Ende jedes Bereichs in der Seitenleiste steht **Unterbereich hinzufügen** – auch am Ende jedes Unterbereichs und auf seiner Übersichtsseite. Gib einen Namen ein und wähle, wer Zugriff hat:

- **Wie „Bereich“** (Standard): alle, die den übergeordneten Bereich sehen, mit denselben Rechten. Änderungen dort gelten auch hier.
- **Eigene Rechte**: nur du und wen du in den Einstellungen des Unterbereichs hinzufügst.

Unterbereiche gehen höchstens drei Ebenen tief: Bereich → Unterbereich → Unterbereich → Unterbereich. Anlegen darf, wer im übergeordneten Bereich bearbeiten darf. Verschlüsselte Bereiche haben keine Unterbereiche.

In der Seitenleiste steht ein Unterbereich als Ordner mit der Zahl seiner Seiten, darunter seine Seiten und Unterbereiche. Ein Schloss zeigt eigene Rechte. Der Pfeil klappt den Ordner auf und zu, ein Klick auf den Namen öffnet die Übersichtsseite. Öffnest du eine Seite in einem Unterbereich, klappen ihre Ordner auf, und der Pfad oben zeigt **Bereich / Unterbereich / Seite**.

## Wer was sieht {since=0.13.0}

Unter **⋯ → Bereich bearbeiten …** am Unterbereich (oder dem Zahnrad auf seiner Übersichtsseite) steht **Wer hat Zugriff?**:

- **Wie „Bereich“**: Der Unterbereich folgt dem übergeordneten Bereich. Liegt er in einem privaten Bereich, ist auch er privat.
- **Eigene Rechte**: Nur die Besitzerin oder der Besitzer des Unterbereichs und die Personen und [Gruppen](/workspaces-and-permissions#gruppen) in der Liste – jeweils mit **Ansehen** (Lesen und Kommentieren) oder **Bearbeiten**. Das kann enger sein als der Bereich: Wer „Firma“ sieht, sieht „Personal“ deshalb noch nicht.

Unterbereiche darin erben diese Rechte wieder, oder sie haben eigene. Die Rechte gelten überall, wo Seiten auftauchen: Seitenleiste, Suche, Links und „Verlinkt von“, Erwähnungen, eingebettete Seiten, Exporte und Restore-Archive, die API und der MCP-Server, der Papierkorb. Wer einen Unterbereich nicht sehen darf, erfährt nicht einmal seinen Namen – es sei denn, eine einzelne Seite darin wurde ihm unter **Teilen** freigegeben.

Die Rechte ändert, wer den Unterbereich verwaltet: Eigentümer des Arbeitsbereichs und die Besitzerin oder der Besitzer des Unterbereichs oder eines Bereichs darüber. Auf „Wie Bereich“ zurückstellen oder Rechte vergeben darf nur, wer den Unterbereich selbst sieht.

> [!NOTE]
> Verschiebst du eine Seite in einen Unterbereich mit eigenen Rechten, sehen sie danach nur noch die Berechtigten; verschiebst du sie hinaus, sehen sie alle, die das Ziel sehen. Verschieben darf, wer in beiden Bereichen bearbeiten darf – wie zwischen Bereichen.

## Die Übersichtsseite {since=0.13.0}

Ein Klick auf einen Unterbereich öffnet seine Übersicht. Wie sie aussieht, wählst du in den Einstellungen unter **Übersichtsseite**:

- **Wiki-Startseite** (Standard): oben Name und Beschreibung, darunter die **angehefteten** Seiten, die Unterbereiche als Karten mit ihren ersten Seiten und „N Seiten →“, rechts **Zuletzt geändert** (auch aus Unterbereichen) und **Weitere Seiten**.
- **Karten**: alle Seiten und Unterbereiche als Karten, gefiltert nach Dokumenten, Ordnern oder Datenbanken.
- **Liste**: eine Tabelle mit Titel, Art, Änderung, Erstellung und Unterseiten; ein Klick auf eine Spalte sortiert.
- **Eigene Seite**: Eine Seite des Unterbereichs ist die Übersicht und öffnet sich direkt.

Mit **Wiki-Startseite**, **Karten** und **Liste** oben auf der Übersicht wechselst du die Ansicht; wer im Unterbereich bearbeiten darf, ändert damit die Übersicht für alle. Seiten heftest du in der Liste oder unter **Weitere Seiten** mit der Stecknadel an.

## Löschen, wiederherstellen, duplizieren {since=0.13.0}

- **Unterbereich löschen** fragt, wohin die Seiten gehen: **Nach „Bereich“ verschieben** (Seiten und Unterbereiche bleiben und bekommen dessen Rechte; nur wer den Unterbereich sieht und im Bereich bearbeiten darf) oder **Mit in den Papierkorb**.
- Ein Bereich im Papierkorb nimmt seine Unterbereiche mit; **Wiederherstellen** holt alles zurück, was mit ihm ging. Ein Unterbereich, dessen Bereich im Papierkorb liegt, kommt nur mit diesem zurück.
- **Bereich duplizieren** kopiert die Unterbereiche mit, die du sehen darfst. Eigene Rechte werden nicht kopiert: Die Kopie eines Unterbereichs mit eigenen Rechten sieht zunächst nur du.

> [!NOTE]
> Über die API ist ein Unterbereich ein Bereich mit `parent_id`: `space.create` mit `parentId`, `space.move` verschiebt ihn, `space.overview` ändert Beschreibung, Übersicht und angeheftete Seiten. Tags und Eigenschaften eines Bereichs gelten nicht in seinen Unterbereichen – lege sie für den ganzen Arbeitsbereich an, wenn sie überall gebraucht werden.
