-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server-Version:               11.6.2-MariaDB - mariadb.org binary distribution
-- Server-Betriebssystem:        Win64
-- HeidiSQL Version:             12.15.0.7171
-- --------------------------------------------------------
/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;

/*!40101 SET NAMES utf8 */;

/*!50503 SET NAMES utf8mb4 */;

/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;

/*!40103 SET TIME_ZONE='+00:00' */;

/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;

/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;

/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

-- Exportiere Datenbank-Struktur für diehlf2
CREATE DATABASE IF NOT EXISTS `diehlf2` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;

USE `diehlf2`;

-- Exportiere Struktur von Tabelle diehlf2.bestellungen
CREATE TABLE IF NOT EXISTS `bestellungen` (
	`bestellungID` int(11) NOT NULL AUTO_INCREMENT,
	`uuid` varchar(36) NOT NULL,
	`status` int(11) NOT NULL DEFAULT 0,
	`bNettoEK` float NOT NULL DEFAULT 0,
	`bNettoVK` float NOT NULL DEFAULT 0,
	`bMwstVK` float NOT NULL DEFAULT 0,
	`bBruttoVK` float NOT NULL DEFAULT 0,
	`bLieferungVK` float NOT NULL DEFAULT 0,
	`bKundenrabatt` float NOT NULL DEFAULT 0,
	PRIMARY KEY (`bestellungID`),
	KEY `bestellungUser` (`uuid`),
	CONSTRAINT `bestellungUser` FOREIGN KEY (`uuid`) REFERENCES `users` (`uuid`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE = InnoDB AUTO_INCREMENT = 18 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = 'orders';

-- Daten-Export vom Benutzer nicht ausgewählt
-- Exportiere Struktur von Tabelle diehlf2.eigenschaften
CREATE TABLE IF NOT EXISTS `eigenschaften` (
	`eigenschaftID` int(11) NOT NULL AUTO_INCREMENT,
	`kategorieID` int(11) NOT NULL,
	`eigenschaft` varchar(128) NOT NULL,
	`loeschkennzeichen` tinyint (4) NOT NULL DEFAULT 0,
	PRIMARY KEY (`eigenschaftID`),
	KEY `eigenschaftKategorie` (`kategorieID`),
	CONSTRAINT `eigenschaftKategorie` FOREIGN KEY (`kategorieID`) REFERENCES `kategorien` (`kategorieID`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE = InnoDB AUTO_INCREMENT = 116 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = 'category properties';

-- Daten-Export vom Benutzer nicht ausgewählt
-- Exportiere Struktur von Tabelle diehlf2.geraete
CREATE TABLE IF NOT EXISTS `geraete` (
	`geraetID` int(11) NOT NULL AUTO_INCREMENT COMMENT 'device',
	`kategorieID` int(11) NOT NULL COMMENT 'category',
	`geraetName` varchar(128) NOT NULL,
	`hersteller` varchar(128) NOT NULL,
	`nettoEK` decimal(20, 6) NOT NULL,
	`nettoVK` decimal(20, 6) NOT NULL,
	`mwstVK` decimal(20, 6) NOT NULL,
	`bruttoVK` decimal(20, 6) NOT NULL,
	`loeschkennzeichen` tinyint (1) NOT NULL DEFAULT 0,
	PRIMARY KEY (`geraetID`),
	KEY `geraetKategorie` (`kategorieID`),
	CONSTRAINT `geraetKategorie` FOREIGN KEY (`kategorieID`) REFERENCES `kategorien` (`kategorieID`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE = InnoDB AUTO_INCREMENT = 29 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = 'devices';

-- Daten-Export vom Benutzer nicht ausgewählt
-- Exportiere Struktur von Tabelle diehlf2.kategorien
CREATE TABLE IF NOT EXISTS `kategorien` (
	`kategorieID` int(11) NOT NULL AUTO_INCREMENT,
	`kategorieName` varchar(128) NOT NULL,
	`loeschkennzeichen` tinyint (4) NOT NULL DEFAULT 0,
	PRIMARY KEY (`kategorieID`)
) ENGINE = InnoDB AUTO_INCREMENT = 20 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = 'categories';

-- Daten-Export vom Benutzer nicht ausgewählt
-- Exportiere Struktur von Tabelle diehlf2.posten
CREATE TABLE IF NOT EXISTS `posten` (
	`postenID` int(11) NOT NULL AUTO_INCREMENT,
	`geraetID` int(11) NOT NULL,
	`bestellungID` int(11) NOT NULL,
	`menge` int(11) NOT NULL,
	PRIMARY KEY (`postenID`),
	KEY `postenGeraet` (`geraetID`),
	KEY `postenBestellung` (`bestellungID`),
	CONSTRAINT `postenBestellung` FOREIGN KEY (`bestellungID`) REFERENCES `bestellungen` (`bestellungID`) ON DELETE NO ACTION ON UPDATE NO ACTION,
	CONSTRAINT `postenGeraet` FOREIGN KEY (`geraetID`) REFERENCES `geraete` (`geraetID`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE = InnoDB AUTO_INCREMENT = 27 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = 'order items';

-- Daten-Export vom Benutzer nicht ausgewählt
-- Exportiere Struktur von Tabelle diehlf2.users
CREATE TABLE IF NOT EXISTS `users` (
	`uuid` varchar(36) NOT NULL,
	`username` varchar(128) NOT NULL,
	`firstName` varchar(128) NOT NULL,
	`lastName` varchar(128) NOT NULL,
	`firma` varchar(128) DEFAULT NULL,
	`password` varchar(128) NOT NULL,
	`registered` timestamp NOT NULL DEFAULT current_timestamp(),
	`lastLogin` timestamp NOT NULL DEFAULT current_timestamp(),
	`kundenrabatt` int(11) DEFAULT NULL,
	`isAdmin` tinyint (1) NOT NULL DEFAULT 0,
	`loeschkennzeichen` tinyint (1) NOT NULL DEFAULT 0,
	PRIMARY KEY (`uuid`),
	UNIQUE KEY `username` (`username`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

-- Daten-Export vom Benutzer nicht ausgewählt
-- Exportiere Struktur von Tabelle diehlf2.usersgeraete
CREATE TABLE IF NOT EXISTS `usersgeraete` (
	`usersGeraeteID` int(11) NOT NULL AUTO_INCREMENT,
	`geraetID` int(11) NOT NULL,
	`uuid` varchar(36) NOT NULL,
	PRIMARY KEY (`usersGeraeteID`),
	KEY `ugUser` (`uuid`),
	CONSTRAINT `ugGeraet` FOREIGN KEY (`geraetID`) REFERENCES `geraete` (`geraetID`) ON DELETE NO ACTION ON UPDATE NO ACTION,
	CONSTRAINT `ugUser` FOREIGN KEY (`uuid`) REFERENCES `users` (`uuid`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE = InnoDB AUTO_INCREMENT = 54 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = 'users'' devices';

-- Daten-Export vom Benutzer nicht ausgewählt
-- Exportiere Struktur von Tabelle diehlf2.werte
CREATE TABLE IF NOT EXISTS `werte` (
	`wertID` int(11) NOT NULL AUTO_INCREMENT,
	`eigenschaftID` int(11) NOT NULL,
	`geraetID` int(11) NOT NULL,
	`wert` varchar(128) NOT NULL,
	PRIMARY KEY (`wertID`),
	KEY `wertEigenschaft` (`eigenschaftID`),
	KEY `wertGeraet` (`geraetID`),
	CONSTRAINT `wertEigenschaft` FOREIGN KEY (`eigenschaftID`) REFERENCES `eigenschaften` (`eigenschaftID`) ON DELETE NO ACTION ON UPDATE NO ACTION,
	CONSTRAINT `wertGeraet` FOREIGN KEY (`geraetID`) REFERENCES `geraete` (`geraetID`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE = InnoDB AUTO_INCREMENT = 141 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = 'device''s values';

-- Daten-Export vom Benutzer nicht ausgewählt
/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;

/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;

/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
