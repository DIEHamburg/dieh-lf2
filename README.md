# DIEH GmbH Online Shop 🐹

![](./assets/dieh-lf2_webbanner.png)

> Ein privater Online Shop, in dem Unternehmen Geräte aus einer vordefinierten Auswahl bestellen können

> [Here](/README-EN.md) is the doc also in english.

## Disclaimer – Bitte vorab lesen! 🛑

> Bei Fragen kontaktiert mich gerne [hier](https://flwcii.com)

### Schulprojekt (DIEHamburg) 🏫

- Dieses Projekt war ein **Schulprojekt** im Rahmen von DIEHamburg. Daher bitten wir dich, folgende Punkte zu beachten:

- **Keine kommerzielle Nutzung**: Die erstellten Produkte sind nicht für die gewerbliche oder gewinnorientierte Nutzung gedacht.
    - **Demonstrationszweck**: Unser Ziel ist es, zu zeigen, was im Rahmen eines Schulprojekts alles möglich ist und welche Fähigkeiten wir dabei erworben haben.
    - **Lernchance**: Für uns war dieses Projekt eine wertvolle Chance zum Lernen und Experimentieren – nutze es gerne als Inspiration!

### "Abgeschlossen" -> Keine Weiterentwicklung ❄️

- Bitte beachte, dass dieses Projekt als **abgeschlossen** gilt und **nicht aktiv weiterentwickelt** wird. Das bedeutet:
    - **Veralteter Code**: Der Code ist möglicherweise nicht 100% zeitgemäß.
    - **Sicherheitsrisiken**: Durch ältere Versionen oder neue Entwicklungen können Sicherheitsschwachstellen vorhanden sein. Sei dir dessen bewusst, wenn du den Code nutzt.

## Entwickelnde 🧑🏻‍💻

- [Florian (flwcii)](https://flwcii.com)
- [Leona (lyonidass)](https://github.com/lyonidass)
- [Noah (idkwtff)](https://github.com/idkwtff)

## Credits (alphabetisch sortiert) 🤝

> Ein großes Dankeschön an alle Apps, Architekturen und Module, die im Projekt verwendet wurden!

- [aw.webtemplate](https://github.com/flwcii/AW.WebTemplate)
- [bcrypt](https://www.npmjs.com/package/bcrypt)
- [bcryptjs](https://www.npmjs.com/package/bcryptjs)
- [body-parser](https://www.npmjs.com/package/body-parser)
- [cors](https://www.npmjs.com/package/cors)
- [dotenv](https://www.npmjs.com/package/dotenv)
- [express](https://www.npmjs.com/package/express)
- [fs](https://www.npmjs.com/package/fs)
- [JavaScript](https://www.javascript.com/)
- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken)
- [MariaDB Datenbank](https://mariadb.org/)
- [MySQL Datenbank](https://www.mysql.com/de/)
- [mysql2](https://www.npmjs.com/package/mysql2)
- [Node.js](https://nodejs.org/)
- [url](https://www.npmjs.com/package/url)
- [uuid](https://www.npmjs.com/package/uuid)
- [Visual Studio Code](https://code.visualstudio.com/)

## Features ✨

- Bestellungs-Wizard 🛒
- Bestellungsverwaltung 📦
- Verwaltung von Geräte-Kategorien 🗄️
- Verwaltung von Geräten 💻
- Zuweisung von Geräten zu Kunden 🔗
- Verwaltung von Kunden (Usern) 👥
- Usersystem (Anmeldung / Registrierung / Hashing) 🔒

### Bestellungs-Wizard 🛒

Kunden durchlaufen einen intuitiven Bestell-Wizard, der sie Schritt für Schritt durch die Konfiguration und Auswahl der ihnen zugewiesenen Geräte führt. Am Ende des Wizards kann die Bestellung aufgegeben werden.

<img src="./assets/diehlf2-order-wizard-720.gif">

### Bestellungsverwaltung 📦

Admins haben eine zentrale Übersicht über alle eingegangenen Bestellungen. Sie können den Status jeder Bestellung verfolgen (z.B. "In Bearbeitung", "Versandt", "Abgeschlossen") und bei Bedarf anpassen.

<img src="./assets/diehlf2-manage-orders-720.gif">

### Verwaltung von Geräte-Kategorien 🗄️

Admins können Kategorien für Geräte erstellen, bearbeiten und löschen. Jede Kategorie kann eine Bezeichnung und spezifische Merkmale haben, die für die Geräte in dieser Kategorie relevant sind (z.B. "Laptops" mit Merkmalen wie "Arbeitsspeicher", "Festplattengröße").

<img src="./assets/diehlf2-manage-device-categories-720.gif">

### Verwaltung von Geräten 💻

Admins können Geräte hinzufügen, bearbeiten und löschen. Für jedes Gerät werden Details wie Bezeichnung, Hersteller und Netto-Einkaufs- und Verkaufspreise erfasst. Geräte können Kategorien zugewiesen werden.

<img src="./assets/diehlf2-manage-devices-720.gif">

### Zuweisung von Geräten zu Kunden 🔗

Admins können spezifische Geräte oder Gerätegruppen bestimmten Kunden zuweisen. Dies ermöglicht es jedem Kunden, nur die für ihn relevante und vordefinierte Auswahl an Geräten im Shop zu sehen und zu bestellen.

<img src="./assets/diehlf2-assign-devices-720.gif">

### Verwaltung von Kunden (Usern) 👥

Admins können neue Kundenkonten anlegen, bestehende Kundeninformationen bearbeiten und Kunden bei Bedarf deaktivieren oder löschen.

<img src="./assets/diehlf2-manage-customers-720.gif">

### Usersystem (Anmeldung / Registrierung / Hashing) 🔒

Ein robustes Benutzersystem ermöglicht Kunden und Admins die sichere Anmeldung und Registrierung. Passwörter werden mittels Hashing sicher gespeichert.

<img src="./assets/diehlf2-login-register-720.gif">

## Setup (Local) 🛠️

### Was du brauchst (Local) 📦

- NodeJS (aktuelle Version wird empfohlen)
- Erreichbare `MariaDB` oder `MySQL`-Datenbank (Im Beispiel wird eine MariaDB Datenbank benutzt)

### Anleitung (Local) 📄

1. Lade dir das Projekt herunter oder klone es dir
2. Erstelle die benötigten Tabellen innerhalb der Datenbank. Nutze dafür einfach das `/database/schema.sql`-Script
    ```sh
    mariadb -u root -p diehlf2 < database/schema.sql
    ```
3. Die Demodaten fügst du mit dem `/database/demo.sql` Script hinzu
    ```sh
    mariadb -u root -p diehlf2 < database/demo.sql
    ```
4. Erstelle einen Datenbank-Benutzer, der Rechte für die Datenbank besitzt (zB. `diehlf2`)
5. Öffne das Projekt mit deiner IDE (z. B. Visual Studio Code)
6. Öffne ein neues Terminal im Projekt-root-Verzeichnis
7. Installiere im Terminal die erforderlichen Node-Module

    ```sh
    npm i
    ```

8. Erstelle eine `.env`-Datei im root-Verzeichnis. Sie sollte folgendermaßen aussehen:

    ```env
    # database host (eg. 'localhost')
    DB_HOST=localhost
    # database username (eg. diehlf2)
    DB_USER=diehlf2
    # database user’s password
    DB_PASSWORD='mySecretPassword'
    # database name (eg. diehlf2)
    DB_NAME=diehlf2
    # service port (eg. 433)
    PORT=433
    ```

9. Starte die App mit folgendem Befehl:

    ```sh
    npm run start:dev
    ```

    oder

    ```sh
    node start.js
    ```

10. Die App ist nun unter `http://localhost:80` erreichbar

11. Du kannst dich jetzt anmelden -> Du kannst dafür die Beispielbenutzer nutzen:

| Benutzername | Passwort          |
| ------------ | ----------------- |
| `tobias2000` | `mySafePassword1` |
| `Chilli`     | `mySafePassword2` |

## ERD 🌳

```mermaid
---
title: dieh-lf2 ERD
---

erDiagram
    users ||--o{ bestellungen: places
    bestellungen {
        int(11) bestellungID PK "auto increment"
        varchar(36) uuid FK
        int(11) status "default: '0'"
        float bNettoEK "default: '0'"
        float bNettoVK "default: '0'"
        float bMwstVK "default: '0'"
        float bBruttoVK "default: '0'"
        float bLieferungVK "default: '0'"
        float bKundenrabatt "default: '0'"
    }

    kategorien ||--o{ eigenschaften: has
    eigenschaften {
        int(11) eigenschaftID PK "auto increment"
        int(11) kategorieID FK
        varchar(128) eigenschaft
        tinyint(4) loeschkennzeichen "default: '0'"
    }

    kategorien ||--o{ geraete: has
    geraete {
        int(11) geraetID PK "auto increment"
        int(11) kategorieID FK
        varchar(128) geraetName
        varchar(128) hersteller
        decimal(20_6) nettoEK
        decimal(20_6) nettoVK
        decimal(20_6) mwstVK
        decimal(20_6) bruttoVK
        tinyint(1) loeschkennzeichen "default: '0'"
    }

    bestellungen ||--o{ posten: itemizes
    posten }o--|| geraete: specifies
    kategorien {
        int(11) kategorieID PK "auto increment"
        varchar(128) kategorieName
        tinyint(4) loeschkennzeichen "default: '0'"
    }
    posten {
        int(11) postenID PK "auto increment"
        int(11) geraetID FK
        int(11) bestellungID FK
        int(11) menge
    }
    users {
        varchar(36) uuid PK
        varchar(128) username
        varchar(128) firstName
        varchar(128) lastName
        varchar(128) firma "optional"
        varchar(128) password
        timestamp registered "default: 'current_timestamp'"
        timestamp lastLogin "default: 'current_timestamp'"
        int(11) kundenrabatt "optional"
        tinyint(1) isAdmin "default: '0'"
        tinyint(1) loeschkennzeichen "default: '0'"
    }

    usersgeraete }o--|| geraete: assigned
    usersgeraete }o--|| users: assigned
    usersgeraete {
        int(11) usersGeraeteID PK "auto increment"
        int(11) geraetID FK
        varchar(36) uuid FK
    }

    eigenschaften ||--o{ werte: has
    geraete ||--o{ werte: has
    werte {
        int(11) wertID PK "auto increment"
        int(11) eigenschaftID FK
        int(11) geraetID FK
        varchar(128) wert
    }
```

## Herausforderungen 🚧

Während des Projektes gab es unzählige Herausforderungen. Zum einen nutzten wir ein Framework, was auf express.js basiert; Frontend sowie Backend.

Vieles musste selbst geschrieben werden und der Fokus auf Responsiveness war hier noch nicht gegeben. Der klare Fokus war Cookie-Speicherung fürs User-System und die Verwaltung der einzelnen Geräte. Letzteres hat bei der Datenmodelierung gut geklappt. Die Modellierung der `eigenschaften` und `werte` Tabelle mit den jeweiligen `SQL`-Selects ging reibungsloser als ursprünglich gedacht.

Jedoch benötigte der Aufbau und die Umsetzung des kompletten Admin-Panels zu viel Zeit und ist dem fehlenden `CSS`-Frameworks, Typisierung und der mangelnden Priorisierung / Erfahrung zu Grunde zu legen.

Alles in einem konten wir viel aus dem Projekt mitnehmen. Styling, Workflows, Scrum, die Basics der Authentifizierung mit Hashing, der Aufbau eines Webshops von 0 auf (Das Framework besitzt wenig Unterstützung und ist selbstgeschrieben) und die Absprache zwischen Entwickelnden und Beratenden.

## Lizenz ⚖️

Dieses Projekt steht unter der **MIT-Lizenz**, jedoch unter strikter Beachtung des obigen **Disclaimers**. Nenne die App und die Entwickelnden bitte, wenn du sie benutzt.

Du bist herzlich eingeladen, diese Anwendung für **Lernzwecke** und als **Inspiration** zu nutzen. Eine **kommerzielle Verwendung** ist erlaubt, wir würden uns jedoch freuen, wenn du uns kontaktierst.
