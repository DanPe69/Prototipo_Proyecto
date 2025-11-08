-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema steam
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `steam` DEFAULT CHARACTER SET utf8mb4;
USE `steam`;

-- -----------------------------------------------------
-- Table `user`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `user` (
  `id_user` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `image` VARCHAR(255) NULL,
  `registration_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_user`)
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Table `game`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `game` (
  `id_game` INT NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(100) NOT NULL,
  `description` MEDIUMTEXT NULL,
  `cost` DECIMAL(10,2) NULL,
  `release_date` DATE NULL,
  `image` VARCHAR(255) NULL,
  `creation_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_game`)
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Table `library`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `library` (
  `id_library` INT NOT NULL AUTO_INCREMENT,
  `hours_played` DECIMAL(8,2) DEFAULT 0,
  `purchase_date` DATE DEFAULT (CURRENT_DATE),
  `achievements_unlocked` INT DEFAULT 0,
  `user_id_user` INT NOT NULL,
  `game_id_game` INT NOT NULL,
  PRIMARY KEY (`id_library`),
  UNIQUE (`user_id_user`, `game_id_game`),
  INDEX `fk_library_user_idx` (`user_id_user` ASC) VISIBLE,
  INDEX `fk_library_game_idx` (`game_id_game` ASC) VISIBLE,
  CONSTRAINT `fk_library_user`
    FOREIGN KEY (`user_id_user`)
    REFERENCES `user` (`id_user`)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT `fk_library_game`
    FOREIGN KEY (`game_id_game`)
    REFERENCES `game` (`id_game`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB;

SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
