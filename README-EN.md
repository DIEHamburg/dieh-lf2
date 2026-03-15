# DIEH GmbH Online Shop 🐹

![](./assets/dieh-lf2_webbanner.png)

> A private online shop where companies can order devices from a predefined selection

> [Hier](/README.md) ist die Dokumentation auch auf Deutsch.

## Disclaimer – Please read first! 🛑

> For questions, feel free to contact me [here](https://flwcii.com)

### School Project (DIEHamburg) 🏫

- This project was a **school project** as part of DIEHamburg. Please keep the following points in mind:

- **No commercial use**: The created products are not intended for commercial or profit-oriented use.
    - **Demonstration purpose**: Our goal is to show what is possible within the scope of a school project and what skills we have acquired.
    - **Learning opportunity**: For us, this project was a valuable chance to learn and experiment – feel free to use it as inspiration!

### "Completed" -> No Further Development ❄️

- Please note that this project is considered **completed** and is **not actively developed** further. This means:
    - **Outdated code**: The code may not be 100% up to date.
    - **Security risks**: Security vulnerabilities may exist due to older versions or new developments. Be aware of this when using the code.

## Developers 🧑🏻‍💻

- [Florian (flwcii)](https://flwcii.com)
- [Leona (lyonidass)](https://github.com/lyonidass)
- [Noah (idkwtff)](https://github.com/idkwtff)

## Credits (sorted alphabetically) 🤝

> A big thank you to all apps, architectures, and modules used in the project!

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
- [MariaDB Database](https://mariadb.org/)
- [MySQL Database](https://www.mysql.com/)
- [mysql2](https://www.npmjs.com/package/mysql2)
- [Node.js](https://nodejs.org/)
- [url](https://www.npmjs.com/package/url)
- [uuid](https://www.npmjs.com/package/uuid)
- [Visual Studio Code](https://code.visualstudio.com/)

## Features ✨

- Order Wizard 🛒
- Order Management 📦
- Device Category Management 🗄️
- Device Management 💻
- Device Assignment to Customers 🔗
- Customer (User) Management 👥
- User System (Login / Registration / Hashing) 🔒

### Order Wizard 🛒

Customers go through an intuitive order wizard that guides them step by step through the configuration and selection of their assigned devices. At the end of the wizard, the order can be placed.

<img src="./assets/diehlf2-order-wizard-720.gif">

### Order Management 📦

Admins have a central overview of all incoming orders. They can track the status of each order (e.g. "In Progress", "Shipped", "Completed") and adjust it as needed.

<img src="./assets/diehlf2-manage-orders-720.gif">

### Device Category Management 🗄️

Admins can create, edit, and delete categories for devices. Each category can have a name and specific attributes relevant to the devices in that category (e.g. "Laptops" with attributes like "RAM", "Storage Size").

<img src="./assets/diehlf2-manage-device-categories-720.gif">

### Device Management 💻

Admins can add, edit, and delete devices. For each device, details such as name, manufacturer, and net purchase and selling prices are recorded. Devices can be assigned to categories.

<img src="./assets/diehlf2-manage-devices-720.gif">

### Device Assignment to Customers 🔗

Admins can assign specific devices or device groups to certain customers. This allows each customer to only see and order the predefined selection of devices relevant to them in the shop.

<img src="./assets/diehlf2-assign-devices-720.gif">

### Customer (User) Management 👥

Admins can create new customer accounts, edit existing customer information, and deactivate or delete customers as needed.

<img src="./assets/diehlf2-manage-customers-720.gif">

### User System (Login / Registration / Hashing) 🔒

A robust user system allows customers and admins to log in and register securely. Passwords are stored securely using hashing.

<img src="./assets/diehlf2-login-register-720.gif">

## Setup (Local) 🛠️

### What you need (Local) 📦

- NodeJS (latest version recommended)
- An accessible `MariaDB` or `MySQL` database (the example uses a MariaDB database)

### Instructions (Local) 📄

1. Download or clone the project
2. Create the required tables in the database using the `/database/schema.sql` script
    ```sh
    mariadb -u root -p diehlf2 < database/schema.sql
    ```
3. Add the demo data using the `/database/demo.sql` script
    ```sh
    mariadb -u root -p diehlf2 < database/demo.sql
    ```
4. Create a database user with permissions for the database (e.g. `diehlf2`)
5. Open the project in your IDE (e.g. Visual Studio Code)
6. Open a new terminal in the project root directory
7. Install the required Node modules in the terminal

    ```sh
    npm i
    ```

8. Create a `.env` file in the root directory. It should look like this:

    ```env
    # database host (eg. 'localhost')
    DB_HOST=localhost
    # database username (eg. diehlf2)
    DB_USER=diehlf2
    # database user's password
    DB_PASSWORD='mySecretPassword'
    # database name (eg. diehlf2)
    DB_NAME=diehlf2
    # service port (eg. 433)
    PORT=433
    ```

9. Start the app with the following command:

    ```sh
    npm run start:dev
    ```

    or

    ```sh
    node start.js
    ```

10. The app is now accessible at `http://localhost:80`

11. You can now log in -> You can use the example users for this:

| Username     | Password          |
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

## Challenges 🚧

Throughout the project there were countless challenges. For one, we used a framework based on express.js for both frontend and backend.

Much had to be written from scratch and the focus on responsiveness was not yet a priority. The clear focus was on cookie storage for the user system and the management of individual devices. The latter worked well during data modeling. Modeling the `eigenschaften` (attributes) and `werte` (values) tables with the respective `SQL` selects went more smoothly than originally expected.

However, building and implementing the complete admin panel took too much time, which can be attributed to the lack of a `CSS` framework, typing, and insufficient prioritization / experience.

All in all, we were able to take a lot away from the project: styling, workflows, Scrum, the basics of authentication with hashing, building a web shop from scratch (the framework has little support and is self-written), and the coordination between developers and consultants.

## License ⚖️

This project is licensed under the **MIT License**, but strictly subject to the **Disclaimer** above. Please credit the app and the developers when you use it.

You are welcome to use this application for **learning purposes** and as **inspiration**. **Commercial use** is permitted, but we would appreciate it if you contact us.
