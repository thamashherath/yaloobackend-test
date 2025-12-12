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
-- Database: `enig_giftcard_notifications`
--

-- --------------------------------------------------------

--
-- Table structure for table `notification`
--

CREATE TABLE `notification` (
  `id` int(11) NOT NULL,
  `user_mobile` varchar(255) NOT NULL,
  `message` varchar(255) NOT NULL,
  `isRead` tinyint(4) NOT NULL DEFAULT 0,
  `createdAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `title` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `notification`
--

INSERT INTO `notification` (`id`, `user_mobile`, `message`, `isRead`, `createdAt`, `title`) VALUES
(16, '+94716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-06-11 09:33:50.894547', 'Great News!'),
(17, '+94717408180', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-06-11 09:50:16.537150', 'Great News!'),
(18, '+94777510322', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-06-27 16:38:06.409180', 'Great News!'),
(19, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-29 17:56:54.778001', 'You’ve received a gift card!'),
(20, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-29 17:56:55.285368', 'You’ve received a gift card!'),
(21, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-29 19:06:27.939362', 'You’ve received a gift card!'),
(22, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-29 19:06:28.405764', 'You’ve received a gift card!'),
(23, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-29 19:06:28.936460', 'You’ve received a gift card!'),
(24, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-29 19:06:29.414480', 'You’ve received a gift card!'),
(25, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-29 19:06:29.895773', 'You’ve received a gift card!'),
(26, '+94777510322', 'Shaluka, sent you a 5000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-29 19:06:30.374838', 'You’ve received a gift card!'),
(27, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-06-30 00:00:00.065976', 'Gift Card Expiring Soon'),
(28, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-06-30 00:00:00.087037', 'Gift Card Expiring Soon'),
(29, '+94716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-06-30 17:38:27.758302', 'Great News!'),
(30, '+94717408180', 'Nipun, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-30 17:44:43.062250', 'You’ve received a gift card!'),
(31, '+94717408180', 'Nipun, sent you a 2000.00LKR NOLIMIT gift card. Check it out now!', 0, '2025-06-30 17:44:43.485386', 'You’ve received a gift card!'),
(32, '+94717408180', 'Nipun, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-30 17:44:54.427378', 'You’ve received a gift card!'),
(33, '+94717408180', 'Nipun, sent you a 2000.00LKR NOLIMIT gift card. Check it out now!', 0, '2025-06-30 17:44:54.840816', 'You’ve received a gift card!'),
(34, '+94717408180', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-06-30 17:49:05.396130', 'Great News!'),
(35, '+94713419060', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-06-30 17:55:18.860913', 'Great News!'),
(36, '+94713419060', 'Nipun, sent you a 10000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-30 18:09:38.831955', 'You’ve received a gift card!'),
(37, '+94713419060', 'Nipun, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-30 18:09:39.258682', 'You’ve received a gift card!'),
(38, '+94713419060', 'Nipun, sent you a 1000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-06-30 18:09:39.654361', 'You’ve received a gift card!'),
(39, '+94716161047', 'NP, sent you a 2000.00LKR NOLIMIT gift card. Check it out now!', 1, '2025-06-30 18:23:03.295492', 'You’ve received a gift card!'),
(40, '+94716161047', 'NP, sent you a 2000.00LKR NOLIMIT gift card. Check it out now!', 1, '2025-06-30 18:23:03.699579', 'You’ve received a gift card!'),
(41, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-01 00:00:00.091535', 'Gift Card Expiring Soon'),
(42, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-01 00:00:00.109106', 'Gift Card Expiring Soon'),
(43, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-01 00:00:00.122194', 'Gift Card Expiring Soon'),
(44, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-01 00:00:00.136087', 'Gift Card Expiring Soon'),
(45, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-01 00:00:00.145575', 'Gift Card Expiring Soon'),
(46, '+94777510322', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-01 08:24:04.936573', 'Great News!'),
(47, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-07-01 11:27:38.317321', 'You’ve received a gift card!'),
(48, '+94777510322', 'Shaluka, sent you a 2000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-07-01 11:27:38.768912', 'You’ve received a gift card!'),
(49, '+94777510322', 'Shaluka, sent you a 5000.00LKR NOLIMIT gift card. Check it out now!', 0, '2025-07-01 11:27:39.228617', 'You’ve received a gift card!'),
(50, '+94777510322', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-01 11:28:34.358448', 'Great News!'),
(51, '+94777510322', 'Shaluka, sent you a 5000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-07-01 12:17:01.037581', 'You’ve received a gift card!'),
(52, '+94777510322', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-01 19:41:37.041934', 'Great News!'),
(53, '+94777510322', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-01 19:42:56.176301', 'Great News!'),
(54, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-02 00:00:00.065726', 'Gift Card Expiring Soon'),
(55, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-02 00:00:00.076858', 'Gift Card Expiring Soon'),
(56, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-02 00:00:00.084883', 'Gift Card Expiring Soon'),
(57, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-02 00:00:00.092750', 'Gift Card Expiring Soon'),
(58, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-02 00:00:00.101002', 'Gift Card Expiring Soon'),
(59, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-02 00:00:00.107732', 'Gift Card Expiring Soon'),
(60, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-03 00:00:00.056776', 'Gift Card Expiring Soon'),
(61, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-03 00:00:00.072864', 'Gift Card Expiring Soon'),
(62, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-03 00:00:00.082441', 'Gift Card Expiring Soon'),
(63, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-03 00:00:00.090252', 'Gift Card Expiring Soon'),
(64, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-03 00:00:00.100011', 'Gift Card Expiring Soon'),
(65, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-03 00:00:00.107850', 'Gift Card Expiring Soon'),
(66, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-04 00:00:00.113951', 'Gift Card Expiring Soon'),
(67, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-04 00:00:00.127328', 'Gift Card Expiring Soon'),
(68, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-04 00:00:00.140668', 'Gift Card Expiring Soon'),
(69, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-04 00:00:00.149248', 'Gift Card Expiring Soon'),
(70, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-04 00:00:00.160249', 'Gift Card Expiring Soon'),
(71, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-04 00:00:00.169528', 'Gift Card Expiring Soon'),
(72, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-05 00:00:00.066510', 'Gift Card Expiring Soon'),
(73, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-05 00:00:00.076716', 'Gift Card Expiring Soon'),
(74, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-05 00:00:00.085199', 'Gift Card Expiring Soon'),
(75, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-05 00:00:00.093184', 'Gift Card Expiring Soon'),
(76, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-05 00:00:00.101070', 'Gift Card Expiring Soon'),
(77, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-05 00:00:00.106517', 'Gift Card Expiring Soon'),
(78, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-06 00:00:00.083451', 'Gift Card Expiring Soon'),
(79, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-06 00:00:00.102284', 'Gift Card Expiring Soon'),
(80, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-06 00:00:00.113408', 'Gift Card Expiring Soon'),
(81, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-06 00:00:00.123873', 'Gift Card Expiring Soon'),
(82, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-06 00:00:00.131498', 'Gift Card Expiring Soon'),
(83, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-06 00:00:00.139180', 'Gift Card Expiring Soon'),
(84, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-07 00:00:00.065312', 'Gift Card Expiring Soon'),
(85, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-07 00:00:00.076424', 'Gift Card Expiring Soon'),
(86, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-07 00:00:00.095525', 'Gift Card Expiring Soon'),
(87, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-07 00:00:00.105681', 'Gift Card Expiring Soon'),
(88, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-07 00:00:00.115495', 'Gift Card Expiring Soon'),
(89, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-07 00:00:00.122178', 'Gift Card Expiring Soon'),
(90, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-08 00:00:00.113981', 'Gift Card Expiring Soon'),
(91, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-08 00:00:00.128654', 'Gift Card Expiring Soon'),
(92, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-08 00:00:00.140807', 'Gift Card Expiring Soon'),
(93, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-08 00:00:00.150281', 'Gift Card Expiring Soon'),
(94, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-08 00:00:00.158029', 'Gift Card Expiring Soon'),
(95, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-08 00:00:00.165809', 'Gift Card Expiring Soon'),
(96, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-09 00:00:00.064422', 'Gift Card Expiring Soon'),
(97, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-09 00:00:00.075230', 'Gift Card Expiring Soon'),
(98, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-09 00:00:00.084989', 'Gift Card Expiring Soon'),
(99, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-09 00:00:00.093228', 'Gift Card Expiring Soon'),
(100, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-09 00:00:00.100697', 'Gift Card Expiring Soon'),
(101, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-09 00:00:00.106666', 'Gift Card Expiring Soon'),
(102, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-10 00:00:00.077569', 'Gift Card Expiring Soon'),
(103, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-10 00:00:00.092936', 'Gift Card Expiring Soon'),
(104, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-10 00:00:00.102318', 'Gift Card Expiring Soon'),
(105, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-10 00:00:00.109876', 'Gift Card Expiring Soon'),
(106, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-10 00:00:00.115840', 'Gift Card Expiring Soon'),
(107, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-10 00:00:00.120978', 'Gift Card Expiring Soon'),
(108, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-11 00:00:00.492659', 'Gift Card Expiring Soon'),
(109, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-11 00:00:00.607337', 'Gift Card Expiring Soon'),
(110, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-11 00:00:00.683916', 'Gift Card Expiring Soon'),
(111, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-11 00:00:00.742620', 'Gift Card Expiring Soon'),
(112, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-11 00:00:00.778183', 'Gift Card Expiring Soon'),
(113, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-11 00:00:00.821705', 'Gift Card Expiring Soon'),
(114, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-12 00:00:00.493149', 'Gift Card Expiring Soon'),
(115, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-12 00:00:00.547949', 'Gift Card Expiring Soon'),
(116, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-12 00:00:00.611560', 'Gift Card Expiring Soon'),
(117, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-12 00:00:00.688510', 'Gift Card Expiring Soon'),
(118, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-12 00:00:00.733349', 'Gift Card Expiring Soon'),
(119, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-12 00:00:00.789135', 'Gift Card Expiring Soon'),
(120, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-13 00:00:00.176391', 'Gift Card Expiring Soon'),
(121, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-13 00:00:00.218959', 'Gift Card Expiring Soon'),
(122, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-13 00:00:00.270822', 'Gift Card Expiring Soon'),
(123, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-13 00:00:00.392007', 'Gift Card Expiring Soon'),
(124, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-13 00:00:00.515822', 'Gift Card Expiring Soon'),
(125, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-13 00:00:00.558394', 'Gift Card Expiring Soon'),
(126, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-14 00:00:01.054117', 'Gift Card Expiring Soon'),
(127, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-14 00:00:01.204432', 'Gift Card Expiring Soon'),
(128, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-14 00:00:01.311396', 'Gift Card Expiring Soon'),
(129, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-14 00:00:01.437618', 'Gift Card Expiring Soon'),
(130, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-14 00:00:01.503048', 'Gift Card Expiring Soon'),
(131, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-14 00:00:01.576907', 'Gift Card Expiring Soon'),
(132, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-15 00:00:00.889688', 'Gift Card Expiring Soon'),
(133, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-15 00:00:00.949089', 'Gift Card Expiring Soon'),
(134, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-15 00:00:01.035322', 'Gift Card Expiring Soon'),
(135, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-15 00:00:01.098768', 'Gift Card Expiring Soon'),
(136, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-15 00:00:01.145121', 'Gift Card Expiring Soon'),
(137, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-15 00:00:01.223619', 'Gift Card Expiring Soon'),
(138, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-16 00:00:00.754740', 'Gift Card Expiring Soon'),
(139, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-16 00:00:00.819825', 'Gift Card Expiring Soon'),
(140, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-16 00:00:00.859137', 'Gift Card Expiring Soon'),
(141, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-16 00:00:00.923585', 'Gift Card Expiring Soon'),
(142, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-16 00:00:00.975324', 'Gift Card Expiring Soon'),
(143, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-16 00:00:01.044772', 'Gift Card Expiring Soon'),
(144, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-17 00:00:01.498006', 'Gift Card Expiring Soon'),
(145, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-17 00:00:01.821465', 'Gift Card Expiring Soon'),
(146, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-17 00:00:02.503709', 'Gift Card Expiring Soon'),
(147, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-17 00:00:02.613673', 'Gift Card Expiring Soon'),
(148, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-17 00:00:02.655892', 'Gift Card Expiring Soon'),
(149, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-17 00:00:02.703204', 'Gift Card Expiring Soon'),
(150, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-18 00:00:00.388614', 'Gift Card Expiring Soon'),
(151, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-18 00:00:00.459897', 'Gift Card Expiring Soon'),
(152, '+94717408180', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-18 00:00:00.590316', 'Gift Card Expiring Soon'),
(153, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-18 00:00:00.707345', 'Gift Card Expiring Soon'),
(154, '+94716161047', 'Your NOLIMIT gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-18 00:00:00.775792', 'Gift Card Expiring Soon'),
(155, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-18 00:00:00.835705', 'Gift Card Expiring Soon'),
(156, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 06:22:55.798800', 'Great News!'),
(157, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 06:22:55.942323', 'Great News!'),
(158, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 06:22:56.260991', 'Great News!'),
(159, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 06:24:16.671136', 'Great News!'),
(160, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:48:45.888125', 'Password Reset Successful'),
(161, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:48:52.003150', 'Password Reset Successful'),
(162, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:49:01.996080', 'Password Reset Successful'),
(163, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:49:09.607890', 'Password Reset Successful'),
(164, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:49:21.714597', 'Password Reset Successful'),
(165, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:49:25.676240', 'Password Reset Successful'),
(166, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:50:23.383253', 'Password Reset Successful'),
(167, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:50:23.927850', 'Password Reset Successful'),
(168, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:50:30.134710', 'Password Reset Successful'),
(169, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:50:34.706907', 'Password Reset Successful'),
(170, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:50:40.030208', 'Password Reset Successful'),
(171, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:50:47.206895', 'Password Reset Successful'),
(172, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:51:23.204293', 'Password Reset Successful'),
(173, '+940716161047', 'Your account password has been successfully reset.', 1, '2025-07-18 06:54:22.339799', 'Password Reset Successful'),
(174, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 07:27:03.493714', 'Great News!'),
(175, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 07:27:34.317136', 'Great News!'),
(176, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 07:27:34.750746', 'Great News!'),
(177, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-18 07:34:40.436827', 'Great News!'),
(178, '+94742569370', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 08:15:38.528609', 'Great News!'),
(179, '+94742569370', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 09:12:13.678618', 'Great News!'),
(180, '+94742569370', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 09:12:14.161509', 'Great News!'),
(181, '+94742569370', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 11:22:46.353856', 'Great News!'),
(182, '+94742569370', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-07-18 11:22:47.381913', 'Great News!'),
(183, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-19 00:00:00.636020', 'Gift Card Expiring Soon'),
(184, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-19 00:00:00.722498', 'Gift Card Expiring Soon'),
(185, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-19 00:00:00.874079', 'Gift Card Expiring Soon'),
(186, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-20 00:00:00.663272', 'Gift Card Expiring Soon'),
(187, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-20 00:00:00.723949', 'Gift Card Expiring Soon'),
(188, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-20 00:00:00.879039', 'Gift Card Expiring Soon'),
(189, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-21 00:00:00.611890', 'Gift Card Expiring Soon'),
(190, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-21 00:00:00.680374', 'Gift Card Expiring Soon'),
(191, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-21 00:00:00.826364', 'Gift Card Expiring Soon'),
(192, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-22 00:00:00.379552', 'Gift Card Expiring Soon'),
(193, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-22 00:00:00.425054', 'Gift Card Expiring Soon'),
(194, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-22 00:00:00.511347', 'Gift Card Expiring Soon'),
(195, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-23 00:00:05.544154', 'Gift Card Expiring Soon'),
(196, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-23 00:00:05.722221', 'Gift Card Expiring Soon'),
(197, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-23 00:00:06.218366', 'Gift Card Expiring Soon'),
(198, '+94742569370', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-23 09:17:29.322199', 'Great News!'),
(199, '+94742569370', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-23 09:18:03.487323', 'Great News!'),
(200, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-24 00:00:01.001004', 'Gift Card Expiring Soon'),
(201, '+94777510322', 'Your Cool Planet gift card worth 2000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-24 00:00:05.592496', 'Gift Card Expiring Soon'),
(202, '+94777510322', 'Your NOLIMIT gift card worth 5000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-24 00:00:07.513767', 'Gift Card Expiring Soon'),
(203, '+94716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-24 19:50:02.758593', 'Great News!'),
(204, '+94716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-24 19:50:04.921217', 'Great News!'),
(205, '+94777510322', 'Nipun, sent you a 1.00LKR Cool Planet gift card. Check it out now!', 0, '2025-07-24 19:57:22.085166', 'You’ve received a gift card!'),
(206, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-24 19:59:29.801748', 'Great News!'),
(207, '+940716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-07-24 20:00:22.236751', 'Great News!'),
(208, '+94716161047', 'Your account password has been successfully reset.', 0, '2025-07-28 13:04:35.387469', 'Password Reset Successful'),
(209, '+94777510322', 'Nipun, sent you a 1000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-07-28 13:49:28.633644', 'You’ve received a gift card!'),
(210, '+94777510322', 'Nipun, sent you a 1000.00LKR NOLIMIT gift card. Check it out now!', 0, '2025-07-28 13:49:29.133603', 'You’ve received a gift card!'),
(211, '+94777510322', 'Nipun, sent you a 1000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-07-28 13:49:44.392722', 'You’ve received a gift card!'),
(212, '+94777510322', 'Nipun, sent you a 1000.00LKR NOLIMIT gift card. Check it out now!', 0, '2025-07-28 13:49:44.898716', 'You’ve received a gift card!'),
(213, '+94777510322', 'Nipun, sent you a 1000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-07-28 13:49:47.794924', 'You’ve received a gift card!'),
(214, '+94777510322', 'Nipun, sent you a 1000.00LKR NOLIMIT gift card. Check it out now!', 0, '2025-07-28 13:49:48.286733', 'You’ve received a gift card!'),
(215, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-29 00:00:00.709983', 'Gift Card Expiring Soon'),
(216, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-30 00:00:00.742358', 'Gift Card Expiring Soon'),
(217, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-07-31 00:00:00.825811', 'Gift Card Expiring Soon'),
(218, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-01 00:00:00.921790', 'Gift Card Expiring Soon'),
(219, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-02 00:00:00.928478', 'Gift Card Expiring Soon'),
(220, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-03 00:00:00.687416', 'Gift Card Expiring Soon'),
(221, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-04 00:00:00.608991', 'Gift Card Expiring Soon'),
(222, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-05 00:00:00.842069', 'Gift Card Expiring Soon'),
(223, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-06 00:00:01.091031', 'Gift Card Expiring Soon'),
(224, '+94716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-08-06 21:15:28.164633', 'Great News!'),
(225, '+94716161047', 'Your account has been successfully created. Start shopping for gift cards now!', 0, '2025-08-06 21:15:29.667807', 'Great News!'),
(226, '+94716161047', 'Nipun, sent you a 1000.00LKR Cool Planet gift card. Check it out now!', 0, '2025-08-06 21:20:50.075084', 'You’ve received a gift card!'),
(227, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-07 00:00:00.437616', 'Gift Card Expiring Soon'),
(228, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-08 00:00:01.464680', 'Gift Card Expiring Soon'),
(229, '+94777510322', 'Your NOLIMIT gift card worth 1000.00 LKR will expire soon. Don\'t miss it!', 0, '2025-08-09 00:00:00.366968', 'Gift Card Expiring Soon');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `notification`
--
ALTER TABLE `notification`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `notification`
--
ALTER TABLE `notification`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=230;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
