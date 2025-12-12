-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Jun 18, 2025 at 05:04 PM
-- Server version: 9.1.0
-- PHP Version: 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `enig_giftcard`
--

-- --------------------------------------------------------

--
-- Table structure for table `giftcard`
--

DROP TABLE IF EXISTS `giftcard`;
CREATE TABLE IF NOT EXISTS `giftcard` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sender_mobile` varchar(255) NOT NULL,
  `receiver_mobile` varchar(255) DEFAULT NULL,
  `merchant_id` int DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `category_design_id` int DEFAULT NULL,
  `message` text,
  `qr_code` varchar(255) DEFAULT NULL,
  `status` varchar(255) NOT NULL,
  `is_redeemed` int NOT NULL DEFAULT '0',
  `transaction_id` int DEFAULT NULL,
  `expire_date` datetime DEFAULT NULL,
  `purchased_date` datetime DEFAULT NULL,
  `sent_date` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IDX_725fe831002068c616ac290e2b` (`qr_code`),
  KEY `FK_8c95e8ba61e0c5df11f6171cc92` (`category_design_id`)
) ENGINE=InnoDB AUTO_INCREMENT=46 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `giftcard`
--

INSERT INTO `giftcard` (`id`, `sender_mobile`, `receiver_mobile`, `merchant_id`, `amount`, `category_design_id`, `message`, `qr_code`, `status`, `is_redeemed`, `transaction_id`, `expire_date`, `purchased_date`, `sent_date`) VALUES
(42, '+94768400936', '+94768400936', 2, 1000.00, 7, '', '6a6b6528-b472-4184-8c20-c836fc2a70db', 'PURCHASED', 0, 24, NULL, '2025-06-11 12:14:00', NULL),
(43, '+94768400936', '+94768400936', 2, 2000.00, 5, '', 'de9273a7-5271-4d71-9b0f-97f881d26308', 'PURCHASED', 0, 24, NULL, '2025-06-11 12:14:00', NULL),
(44, '+94768400936', '+94768400936', 2, 2000.00, 5, '', '3d9e984f-749d-4bf1-a042-0ac5efb71d5a', 'DELETED', 0, 25, NULL, '2025-06-11 12:21:08', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `giftcard_category`
--

DROP TABLE IF EXISTS `giftcard_category`;
CREATE TABLE IF NOT EXISTS `giftcard_category` (
  `id` int NOT NULL AUTO_INCREMENT,
  `category_name` varchar(255) NOT NULL,
  `icon` varchar(255) DEFAULT NULL,
  `status` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `giftcard_category`
--

INSERT INTO `giftcard_category` (`id`, `category_name`, `icon`, `status`) VALUES
(1, 'Birthday', '1747654251201-812701402.png', 'ACTIVE'),
(2, 'Thank You', '1747655372299-179634019.png', 'ACTIVE'),
(3, 'Congratulations', '1747655885558-972395005.png', 'ACTIVE'),
(4, 'Wedding', '', 'ACTIVE'),
(5, 'Anniversary', NULL, 'ACTIVE'),
(6, 'Valentines', '1747661311765-507976154.png', 'INACTIVE'),
(8, 'Engagement', '1749462192759-475068872.jpg', 'INACTIVE');

-- --------------------------------------------------------

--
-- Table structure for table `giftcard_category_design`
--

DROP TABLE IF EXISTS `giftcard_category_design`;
CREATE TABLE IF NOT EXISTS `giftcard_category_design` (
  `id` int NOT NULL AUTO_INCREMENT,
  `design` varchar(255) NOT NULL,
  `category_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_acf93f0541741526dc8bccda6f7` (`category_id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `giftcard_category_design`
--

INSERT INTO `giftcard_category_design` (`id`, `design`, `category_id`) VALUES
(1, '1747654251218-786474498.png', 1),
(2, '1747654251225-462997369.png', 1),
(3, '1747654251257-728739026.png', 1),
(4, '1747654251265-782368781.png', 1),
(5, '1747655372302-328866445.png', 2),
(6, '1747655372315-185309689.png', 2),
(7, '1747655885560-963160173.png', 3),
(8, '1747655885563-859806278.png', 3),
(9, '1747310996378-68457567.png', 3),
(10, '1747656157850-375703527.png', 4),
(11, '1747656157855-125068903.png', 4),
(12, '1747310923242-536599007.png', 2),
(13, '1747310996381-302798816.png', 3),
(14, '1747661241172-40282033.png', 5),
(15, '1747661241180-113586578.png', 5),
(16, '1747661241182-299735470.png', 5),
(17, '1747661311767-186513171.png', 6),
(19, '1749462192760-519503675.jpg', 8),
(20, '1749462192760-552190475.jpg', 8);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `giftcard`
--
ALTER TABLE `giftcard`
  ADD CONSTRAINT `FK_8c95e8ba61e0c5df11f6171cc92` FOREIGN KEY (`category_design_id`) REFERENCES `giftcard_category_design` (`id`);

--
-- Constraints for table `giftcard_category_design`
--
ALTER TABLE `giftcard_category_design`
  ADD CONSTRAINT `FK_acf93f0541741526dc8bccda6f7` FOREIGN KEY (`category_id`) REFERENCES `giftcard_category` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
