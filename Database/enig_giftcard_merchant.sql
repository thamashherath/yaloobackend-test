-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Aug 09, 2025 at 04:40 PM
-- Server version: 10.3.39-MariaDB-0ubuntu0.20.04.2
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `enig_giftcard_merchant`
--

-- --------------------------------------------------------

--
-- Table structure for table `category`
--

CREATE TABLE `category` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `category`
--

INSERT INTO `category` (`id`, `name`) VALUES
(1, 'Fashion'),
(2, 'Cosmetics'),
(3, 'Electronics'),
(4, 'Toys & Stationary'),
(5, 'Salon'),
(6, 'Sport & Fitness'),
(7, 'Supermarket'),
(8, 'Entertainment');

-- --------------------------------------------------------

--
-- Table structure for table `merchant`
--

CREATE TABLE `merchant` (
  `id` int(11) NOT NULL,
  `brc_number` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `branch` varchar(255) NOT NULL,
  `contact_number` varchar(255) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `valid_period` int(11) NOT NULL,
  `acc_number` varchar(255) NOT NULL,
  `address_number` varchar(255) DEFAULT NULL,
  `street_name` varchar(255) DEFAULT NULL,
  `city` varchar(255) NOT NULL,
  `district` varchar(255) NOT NULL,
  `province` varchar(255) DEFAULT NULL,
  `country` varchar(255) NOT NULL,
  `acc_type` varchar(255) NOT NULL,
  `bank_name` varchar(255) NOT NULL,
  `bank_branch` varchar(255) NOT NULL,
  `status` varchar(255) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `branch_code` varchar(255) DEFAULT NULL,
  `acc_owner` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `tagline` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `merchant`
--

INSERT INTO `merchant` (`id`, `brc_number`, `name`, `branch`, `contact_number`, `image`, `logo`, `valid_period`, `acc_number`, `address_number`, `street_name`, `city`, `district`, `province`, `country`, `acc_type`, `bank_name`, `bank_branch`, `status`, `email`, `password`, `branch_code`, `acc_owner`, `description`, `tagline`) VALUES
(1, 'CRN A1BC22', 'Cool Planet', 'Colombo', '0771234567', '1751052354461-880582728.webp', '1751052354453-852165376.png', 150, '123456789', '178', 'Colombo - Batticaloa Hwy', 'Maharagama', 'Colombo', 'Western', 'Sri Lanka', 'Savings', 'BOC', 'Nugegoda', 'active', NULL, '', NULL, '', 'Cool Planet Is Your Future', 'Cool Planet New Year Offers'),
(2, '001', 'NOLIMIT', 'test', '0706770000', '1751052519399-878007580.jpeg', '1751052519374-821719153.png', 0, '3242412365', '1231', 'sa', 'Nugegoda', 'Colombo', 'dsfsf', 'Sri Lanka', 'save', 'Com Bank', 'Kottawa', 'active', 'nolimit@enigmasolutions.biz', '', '00125', 'nolimit', 'hop NOLIMIT for the best deals and steals on clothing, accessories, homeware & more', 'New Year Season With NOLIMIT Shoping');

-- --------------------------------------------------------

--
-- Table structure for table `merchant_category`
--

CREATE TABLE `merchant_category` (
  `id` int(11) NOT NULL,
  `merchant_id` int(11) DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `merchant_category`
--

INSERT INTO `merchant_category` (`id`, `merchant_id`, `category_id`) VALUES
(17, 1, 1),
(18, 1, 2),
(11, 2, 1),
(12, 2, 2),
(13, 2, 3),
(14, 2, 4),
(15, 2, 6),
(16, 2, 8);

-- --------------------------------------------------------

--
-- Table structure for table `offers_entity`
--

CREATE TABLE `offers_entity` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'ACTIVE',
  `image` varchar(255) NOT NULL,
  `expire_date` datetime DEFAULT NULL,
  `merchant_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `category`
--
ALTER TABLE `category`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `merchant`
--
ALTER TABLE `merchant`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `IDX_d5359bb1829c44c89f3804a4d3` (`brc_number`);

--
-- Indexes for table `merchant_category`
--
ALTER TABLE `merchant_category`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `IDX_71feabd36f863a48157780d2c0` (`merchant_id`,`category_id`),
  ADD KEY `FK_71735ae332d8263c02536f01f84` (`category_id`);

--
-- Indexes for table `offers_entity`
--
ALTER TABLE `offers_entity`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK_671e6f628097cc74dff3d3480ec` (`merchant_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `category`
--
ALTER TABLE `category`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `merchant`
--
ALTER TABLE `merchant`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `merchant_category`
--
ALTER TABLE `merchant_category`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `offers_entity`
--
ALTER TABLE `offers_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `merchant_category`
--
ALTER TABLE `merchant_category`
  ADD CONSTRAINT `FK_5bc500480db15a7ecf133d1dd97` FOREIGN KEY (`merchant_id`) REFERENCES `merchant` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_71735ae332d8263c02536f01f84` FOREIGN KEY (`category_id`) REFERENCES `category` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `offers_entity`
--
ALTER TABLE `offers_entity`
  ADD CONSTRAINT `FK_671e6f628097cc74dff3d3480ec` FOREIGN KEY (`merchant_id`) REFERENCES `merchant` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
