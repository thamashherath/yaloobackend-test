SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

--
-- Database: `enig_giftcard_admin`
--
CREATE DATABASE IF NOT EXISTS `enig_giftcard_admin`;
USE `enig_giftcard_admin`;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(255) NOT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'ACTIVE',
  `otp` varchar(255) DEFAULT NULL,
  `otpExpiry` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IDX_97672ac88f789774dd47f7c8be` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `profile_picture`, `email`, `password`, `role`, `status`, `otp`, `otpExpiry`) VALUES
(1, 'Super', 'Admin', NULL, 'superadmin@gmail.com', '$2b$10$FvfRKSyumUpoLfYS8B5qVevCZw5mIoyPGA6P0AR510TYdHikC6LTe', 'Super Admin', 'ACTIVE', '164966', '2025-06-13 09:18:40');
COMMIT;

-- --------------------------------------------------------------------------

--
-- Database: `enig_giftcard_complaint`
--
CREATE DATABASE IF NOT EXISTS `enig_giftcard_complaint`;
USE `enig_giftcard_complaint`;

-- --------------------------------------------------------

--
-- Table structure for table `complaint`
--

DROP TABLE IF EXISTS `complaint`;
CREATE TABLE IF NOT EXISTS `complaint` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_mobile` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `attachmentUrl` varchar(255) DEFAULT NULL,
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `status` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `complaint`
--

INSERT INTO `complaint` (`id`, `user_mobile`, `type`, `description`, `attachmentUrl`, `createdAt`, `status`) VALUES
(5, '+94768400936', 'Bug', 'I had a Bug', NULL, '2025-06-10 22:10:46.251574', 'PENDING');
COMMIT;

-- ----------------------------------------------------------

--
-- Database: `enig_giftcard_logs`
--
CREATE DATABASE IF NOT EXISTS `enig_giftcard_logs`;
USE `enig_giftcard_logs`;

-- --------------------------------------------------------

--
-- Table structure for table `log`
--

DROP TABLE IF EXISTS `log`;
CREATE TABLE IF NOT EXISTS `log` (
  `id` int NOT NULL AUTO_INCREMENT,
  `service` varchar(255) NOT NULL,
  `action` varchar(255) NOT NULL,
  `user_id` int NOT NULL,
  `details` json DEFAULT NULL,
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=177 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `log`
--

INSERT INTO `log` (`id`, `service`, `action`, `user_id`, `details`, `createdAt`) VALUES
(3, 'user-service', 'login_success', 5, NULL, '2025-05-07 17:34:31.725176'),
(4, 'user-service', 'login_success', 5, NULL, '2025-05-08 12:46:07.697501'),
(5, 'user-service', 'login_success', 5, NULL, '2025-05-08 13:03:53.960212'),
(6, 'user-service', 'login_success', 5, NULL, '2025-05-08 13:07:15.770376'),
(7, 'user-service', 'otp_generated', 6, '{\"otp\": \"74395\"}', '2025-05-09 12:06:54.983963'),
(8, 'user-service', 'register_with_mobile', 6, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:06:54.986176'),
(9, 'user-service', 'otp_verified', 6, NULL, '2025-05-09 12:07:06.882183'),
(10, 'user-service', 'otp_generated', 7, '{\"otp\": \"49164\"}', '2025-05-09 12:12:07.113028'),
(11, 'user-service', 'register_with_mobile', 7, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:12:07.113331'),
(12, 'user-service', 'otp_verified', 7, NULL, '2025-05-09 12:12:16.374863'),
(13, 'user-service', 'otp_generated', 7, '{\"otp\": \"74064\"}', '2025-05-09 12:15:55.763031'),
(14, 'user-service', 'register_with_mobile', 7, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:15:55.763972'),
(15, 'user-service', 'otp_verified', 7, NULL, '2025-05-09 12:16:06.894413'),
(16, 'user-service', 'otp_generated', 8, '{\"otp\": \"89700\"}', '2025-05-09 12:21:01.777789'),
(17, 'user-service', 'register_with_mobile', 8, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:21:01.778004'),
(18, 'user-service', 'otp_verified', 8, NULL, '2025-05-09 12:21:15.731575'),
(19, 'user-service', 'otp_verified', 8, NULL, '2025-05-09 12:22:28.938686'),
(20, 'user-service', 'otp_generated', 9, '{\"otp\": \"18662\"}', '2025-05-09 12:27:56.534251'),
(21, 'user-service', 'register_with_mobile', 9, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:27:56.535113'),
(22, 'user-service', 'otp_verified', 9, NULL, '2025-05-09 12:28:08.853342'),
(23, 'user-service', 'otp_generated', 10, '{\"otp\": \"20150\"}', '2025-05-09 12:33:46.694238'),
(24, 'user-service', 'register_with_mobile', 10, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:33:46.695091'),
(25, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:33:58.093229'),
(26, 'user-service', 'otp_generated', 10, '{\"otp\": \"65295\"}', '2025-05-09 12:35:55.439480'),
(27, 'user-service', 'register_with_mobile', 10, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:35:55.439658'),
(28, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:36:06.320817'),
(29, 'user-service', 'otp_generated', 10, '{\"otp\": \"32286\"}', '2025-05-09 12:37:45.026189'),
(30, 'user-service', 'register_with_mobile', 10, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:37:45.027150'),
(31, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:37:53.344904'),
(32, 'user-service', 'otp_generated', 10, '{\"otp\": \"93877\"}', '2025-05-09 12:42:25.583998'),
(33, 'user-service', 'register_with_mobile', 10, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:42:25.584897'),
(34, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:42:33.199296'),
(35, 'user-service', 'otp_generated', 10, '{\"otp\": \"18313\"}', '2025-05-09 12:44:44.814707'),
(36, 'user-service', 'register_with_mobile', 10, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:44:44.815039'),
(37, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:44:51.956976'),
(38, 'user-service', 'otp_generated', 10, '{\"otp\": \"14009\"}', '2025-05-09 12:46:33.418710'),
(39, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:46:46.969061'),
(40, 'user-service', 'otp_generated', 10, '{\"otp\": \"97574\"}', '2025-05-09 12:49:06.539440'),
(41, 'user-service', 'register_with_mobile', 10, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:49:06.540224'),
(42, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:49:14.086023'),
(43, 'user-service', 'otp_generated', 10, '{\"otp\": \"77559\"}', '2025-05-09 12:51:18.538365'),
(44, 'user-service', 'register_with_mobile', 10, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:51:18.538744'),
(45, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:51:26.383788'),
(46, 'user-service', 'otp_generated', 10, '{\"otp\": \"25586\"}', '2025-05-09 12:55:20.992685'),
(47, 'user-service', 'register_with_mobile', 10, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 12:55:20.992881'),
(48, 'user-service', 'otp_verified', 10, NULL, '2025-05-09 12:55:32.247051'),
(49, 'user-service', 'otp_generated', 11, '{\"otp\": \"85682\"}', '2025-05-09 13:06:01.263047'),
(50, 'user-service', 'register_with_mobile', 11, '{\"mobile_number\": \"+94768400936\"}', '2025-05-09 13:06:01.263245'),
(51, 'user-service', 'otp_verified', 11, NULL, '2025-05-09 13:06:11.451391'),
(52, 'user-service', 'login_success', 11, NULL, '2025-05-09 13:09:29.651349'),
(53, 'user-service', 'user_deleted', 11, '{\"reason\": \"Prefer not to say\"}', '2025-05-10 20:53:55.932886'),
(54, 'user-service', 'user_deleted', 11, '{\"reason\": \"Prefer not to say\"}', '2025-05-10 20:58:19.250264'),
(55, 'user-service', 'user_deleted', 11, '{\"reason\": \"Prefer not to say\"}', '2025-05-10 21:01:01.853133'),
(56, 'user-service', 'otp_generated', 11, '{\"otp\": \"35532\"}', '2025-05-10 21:01:43.160123'),
(57, 'user-service', 'register_with_mobile', 11, '{\"mobile_number\": \"+94768400936\"}', '2025-05-10 21:01:43.168803'),
(58, 'user-service', 'otp_verified', 11, NULL, '2025-05-10 21:02:00.041121'),
(59, 'user-service', 'user_profile_setup', 11, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-05-10 21:12:18.560185'),
(60, 'user-service', 'login_success', 11, NULL, '2025-05-10 21:23:10.094057'),
(61, 'user-service', 'otp_generated', 11, '{\"otp\": \"18255\"}', '2025-05-10 21:25:45.262842'),
(62, 'user-service', 'register_with_mobile', 11, '{\"mobile_number\": \"+94768400936\"}', '2025-05-10 21:25:45.263689'),
(63, 'user-service', 'otp_verified', 11, NULL, '2025-05-10 21:25:57.413352'),
(64, 'user-service', 'login_success', 11, NULL, '2025-05-13 08:59:25.426568'),
(65, 'user-service', 'user_deleted', 11, '{\"reason\": \"Prefer not to say\"}', '2025-05-13 08:59:46.247320'),
(66, 'user-service', 'otp_generated', 12, '{\"otp\": \"53279\"}', '2025-05-13 09:01:06.262097'),
(67, 'user-service', 'register_with_mobile', 12, '{\"mobile_number\": \"+1768400936\"}', '2025-05-13 09:01:06.265187'),
(68, 'user-service', 'otp_verified', 12, NULL, '2025-05-13 09:01:34.168672'),
(69, 'user-service', 'user_profile_setup', 12, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-05-13 09:02:23.744360'),
(70, 'user-service', 'login_success', 11, NULL, '2025-05-13 09:24:29.817287'),
(71, 'user-service', 'user_deleted', 11, '{\"reason\": \"Prefer not to say\"}', '2025-05-13 09:25:02.559478'),
(72, 'user-service', 'otp_generated', 11, '{\"otp\": \"73764\"}', '2025-05-13 09:25:22.032379'),
(73, 'user-service', 'register_with_mobile', 11, '{\"mobile_number\": \"+94768400936\"}', '2025-05-13 09:25:22.033868'),
(74, 'user-service', 'otp_verified', 11, NULL, '2025-05-13 09:25:33.535277'),
(75, 'user-service', 'user_profile_setup', 11, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-05-13 09:26:07.081293'),
(76, 'user-service', 'login_success', 11, NULL, '2025-05-13 09:27:32.397942'),
(77, 'user-service', 'user_deleted', 11, '{\"reason\": \"Prefer not to say\"}', '2025-05-13 09:48:33.037618'),
(78, 'user-service', 'otp_generated', 1, '{\"otp\": \"82780\"}', '2025-05-13 10:26:24.788485'),
(79, 'user-service', 'register_with_mobile', 1, '{\"mobile_number\": \"+94768400936\"}', '2025-05-13 10:26:24.795842'),
(80, 'user-service', 'otp_verified', 1, NULL, '2025-05-13 10:26:38.496094'),
(81, 'user-service', 'user_profile_setup', 1, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-05-13 10:27:16.527642'),
(82, 'user-service', 'login_success', 1, NULL, '2025-05-13 10:28:06.526096'),
(83, 'user-service', 'login_success', 1, NULL, '2025-05-13 10:33:25.658059'),
(84, 'user-service', 'login_success', 1, NULL, '2025-05-13 10:46:44.456523'),
(85, 'user-service', 'user_deleted', 1, '{\"reason\": \"Prefer not to say\"}', '2025-05-13 11:34:28.517139'),
(86, 'user-service', 'otp_generated', 1, '{\"otp\": \"37453\"}', '2025-05-13 11:36:09.611378'),
(87, 'user-service', 'register_with_mobile', 1, '{\"mobile_number\": \"+94768400936\"}', '2025-05-13 11:36:09.612184'),
(88, 'user-service', 'otp_verified', 1, NULL, '2025-05-13 11:36:21.729687'),
(89, 'user-service', 'user_deleted', 1, '{\"reason\": \"Prefer not to say\"}', '2025-05-13 11:51:35.887213'),
(90, 'user-service', 'otp_generated', 1, '{\"otp\": \"27373\"}', '2025-05-13 11:51:56.276875'),
(91, 'user-service', 'register_with_mobile', 1, '{\"mobile_number\": \"+94768400936\"}', '2025-05-13 11:51:56.277172'),
(92, 'user-service', 'otp_verified', 1, NULL, '2025-05-13 11:52:14.558429'),
(93, 'user-service', 'user_profile_setup', 1, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-05-13 11:55:10.434952'),
(94, 'user-service', 'login_success', 1, NULL, '2025-05-13 11:56:29.287575'),
(95, 'user-service', 'otp_generated', 1, '{\"otp\": \"74432\"}', '2025-05-13 13:57:47.562561'),
(96, 'user-service', 'otp_generated', 1, '{\"otp\": \"71420\"}', '2025-05-13 14:00:43.798391'),
(97, 'user-service', 'otp_generated', 1, '{\"otp\": \"23459\"}', '2025-05-13 14:03:17.706628'),
(98, 'user-service', 'otp_generated', 1, '{\"otp\": \"60469\"}', '2025-05-13 14:09:32.045263'),
(99, 'user-service', 'otp_verified', 1, NULL, '2025-05-13 14:09:45.112930'),
(100, 'user-service', 'otp_generated', 1, '{\"otp\": \"11841\"}', '2025-05-13 14:23:09.904492'),
(101, 'user-service', 'otp_verified', 1, NULL, '2025-05-13 14:23:21.051711'),
(102, 'user-service', 'otp_generated', 1, '{\"otp\": \"30181\"}', '2025-05-13 14:27:19.703425'),
(103, 'user-service', 'otp_verified', 1, NULL, '2025-05-13 14:27:28.684275'),
(104, 'user-service', 'otp_generated', 1, '{\"otp\": \"23668\"}', '2025-05-13 14:29:30.446100'),
(105, 'user-service', 'otp_verified', 1, NULL, '2025-05-13 14:29:37.335672'),
(106, 'user-service', 'otp_generated', 1, '{\"otp\": \"30761\"}', '2025-05-13 14:32:48.051947'),
(107, 'user-service', 'otp_verified', 1, NULL, '2025-05-13 14:33:03.923163'),
(108, 'user-service', 'login_success', 1, NULL, '2025-05-13 14:34:06.041374'),
(109, 'user-service', 'login_success', 1, NULL, '2025-05-14 11:33:44.414785'),
(110, 'user-service', 'login_success', 1, NULL, '2025-05-14 11:37:25.128450'),
(111, 'user-service', 'login_success', 1, NULL, '2025-05-14 11:43:16.889267'),
(112, 'user-service', 'login_success', 1, NULL, '2025-05-14 11:54:18.520288'),
(113, 'user-service', 'login_success', 1, NULL, '2025-05-14 11:59:37.524781'),
(114, 'user-service', 'login_success', 1, NULL, '2025-05-14 12:01:45.833496'),
(115, 'user-service', 'login_success', 1, NULL, '2025-05-14 12:06:31.544310'),
(116, 'user-service', 'login_success', 1, NULL, '2025-05-14 12:11:48.628071'),
(117, 'user-service', 'login_success', 1, NULL, '2025-05-14 12:13:37.878581'),
(118, 'user-service', 'login_success', 1, NULL, '2025-05-14 15:50:11.604378'),
(119, 'user-service', 'login_success', 1, NULL, '2025-05-14 16:52:39.381256'),
(120, 'user-service', 'user_deleted', 21, '{\"reason\": null}', '2025-06-08 17:19:59.865798'),
(121, 'user-service', 'user_deleted', 21, '{\"reason\": null}', '2025-06-08 17:21:31.731012'),
(122, 'user-service', 'user_deleted', 21, '{\"reason\": null}', '2025-06-08 17:21:32.871886'),
(123, 'user-service', 'user_deleted', 21, '{\"reason\": null}', '2025-06-08 17:21:34.637626'),
(124, 'user-service', 'user_deleted', 21, '{\"reason\": null}', '2025-06-08 17:22:38.660141'),
(125, 'user-service', 'user_deleted', 21, '{\"reason\": null}', '2025-06-08 17:22:52.897345'),
(126, 'user-service', 'user_profile_setup', 21, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:10:16.191629'),
(127, 'user-service', 'user_profile_setup', 21, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:16:30.331438'),
(128, 'user-service', 'user_profile_setup', 19, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:19:12.030391'),
(129, 'user-service', 'user_profile_setup', 21, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:26:41.730106'),
(130, 'user-service', 'user_profile_setup', 21, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:32:56.004598'),
(131, 'user-service', 'user_profile_setup', 21, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:35:00.569723'),
(132, 'user-service', 'user_profile_setup', 19, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:35:42.133176'),
(133, 'user-service', 'user_profile_setup', 19, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:36:33.919961'),
(134, 'user-service', 'user_profile_setup', 19, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 09:36:39.869885'),
(135, 'user-service', 'user_profile_setup', 21, '{\"updatedFields\": [\"first_name\", \"last_name\", \"email\", \"dob\"]}', '2025-06-09 11:57:24.169712'),
(136, 'giftcard-service', 'create_category', 0, '{\"icon\": \"1749461612866-738790852.jpg\", \"category_id\": 7, \"category_name\": \"Engagement\", \"design_files_count\": 1}', '2025-06-09 15:03:32.920363'),
(137, 'giftcard-service', 'create_category', 0, '{\"icon\": \"1749462192759-475068872.jpg\", \"category_id\": 8, \"category_name\": \"Engagement\", \"design_files_count\": 2}', '2025-06-09 15:13:12.782873'),
(138, 'complaint-service', 'create_complaint', 21, '{\"type\": \"Bug\", \"complaintId\": 5, \"description\": \"I had a Bug\"}', '2025-06-10 22:10:46.355451'),
(139, 'user-service', 'create_rating', 21, '{\"rating\": 3, \"rating_id\": 4}', '2025-06-11 10:32:29.175213'),
(140, 'user-service', 'otp_generated', 21, '{\"otp\": \"92314\"}', '2025-06-11 11:45:20.917338'),
(141, 'user-service', 'register_with_mobile', 21, '{\"mobile_number\": \"+94768400936\"}', '2025-06-11 11:45:20.922586'),
(142, 'user-service', 'otp_verified', 21, NULL, '2025-06-11 11:45:35.573974'),
(143, 'giftcard-service', 'create_giftcard', 21, '{\"giftcard_id\": 39, \"sender_mobile\": \"+94768400936\"}', '2025-06-11 11:46:09.891835'),
(144, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"merchant_id\", \"value\": 4, \"giftcard_id\": \"39\"}', '2025-06-11 11:46:13.940130'),
(145, 'giftcard-service', 'create_giftcard', 21, '{\"giftcard_id\": 40, \"sender_mobile\": \"+94768400936\"}', '2025-06-11 11:47:54.756956'),
(146, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"merchant_id\", \"value\": 4, \"giftcard_id\": \"40\"}', '2025-06-11 11:48:00.072069'),
(147, 'user-service', 'login_success', 21, NULL, '2025-06-11 12:00:32.251999'),
(148, 'giftcard-service', 'create_giftcard', 21, '{\"giftcard_id\": 41, \"sender_mobile\": \"+94768400936\"}', '2025-06-11 12:01:37.542872'),
(149, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"merchant_id\", \"value\": 5, \"giftcard_id\": \"41\"}', '2025-06-11 12:01:41.951025'),
(150, 'user-service', 'login_success', 21, NULL, '2025-06-11 12:06:11.107831'),
(151, 'giftcard-service', 'create_giftcard', 21, '{\"giftcard_id\": 42, \"sender_mobile\": \"+94768400936\"}', '2025-06-11 12:06:42.024466'),
(152, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"merchant_id\", \"value\": 5, \"giftcard_id\": \"42\"}', '2025-06-11 12:06:44.001772'),
(153, 'giftcard-service', 'add_to_cart', 21, '{\"amount\": 1000, \"giftcard_id\": \"42\", \"category_design_id\": 7}', '2025-06-11 12:06:53.850588'),
(154, 'user-service', 'login_success', 21, NULL, '2025-06-11 12:13:00.804246'),
(155, 'giftcard-service', 'create_giftcard', 21, '{\"giftcard_id\": 43, \"sender_mobile\": \"+94768400936\"}', '2025-06-11 12:13:26.103541'),
(156, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"merchant_id\", \"value\": 5, \"giftcard_id\": \"43\"}', '2025-06-11 12:13:28.128584'),
(157, 'giftcard-service', 'add_to_cart', 21, '{\"amount\": 2000, \"giftcard_id\": \"43\", \"category_design_id\": 1}', '2025-06-11 12:13:36.869875'),
(158, 'giftcard-service', 'add_to_cart', 21, '{\"amount\": 2000, \"giftcard_id\": \"43\", \"category_design_id\": 5}', '2025-06-11 12:13:51.559732'),
(159, 'giftcard-service', 'purchase_giftcards', 21, '{\"giftcard_ids\": [42, 43], \"transaction_id\": 24}', '2025-06-11 12:13:59.918697'),
(160, 'transaction-service', 'create_transaction', 21, '{\"amount\": 3000, \"giftcard_ids\": [42, 43], \"transaction_id\": 24}', '2025-06-11 12:13:59.929255'),
(161, 'user-service', 'login_success', 21, NULL, '2025-06-11 12:18:54.665262'),
(162, 'giftcard-service', 'create_giftcard', 21, '{\"giftcard_id\": 44, \"sender_mobile\": \"+94768400936\"}', '2025-06-11 12:20:51.126946'),
(163, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"merchant_id\", \"value\": 5, \"giftcard_id\": \"44\"}', '2025-06-11 12:20:53.256164'),
(164, 'giftcard-service', 'add_to_cart', 21, '{\"amount\": 2000, \"giftcard_id\": \"44\", \"category_design_id\": 5}', '2025-06-11 12:20:59.377588'),
(165, 'giftcard-service', 'purchase_giftcards', 21, '{\"giftcard_ids\": [44], \"transaction_id\": 25}', '2025-06-11 12:21:08.460327'),
(166, 'transaction-service', 'create_transaction', 21, '{\"amount\": 2000, \"giftcard_ids\": [44], \"transaction_id\": 25}', '2025-06-11 12:21:08.470480'),
(167, 'user-service', 'login_success', 21, NULL, '2025-06-11 12:23:55.455248'),
(168, 'user-service', 'login_success', 21, NULL, '2025-06-11 12:25:49.442742'),
(169, 'user-service', 'login_success', 21, NULL, '2025-06-11 12:32:26.998628'),
(170, 'user-service', 'login_success', 21, NULL, '2025-06-11 15:41:34.696338'),
(171, 'giftcard-service', 'create_giftcard', 21, '{\"giftcard_id\": 45, \"sender_mobile\": \"+94768400936\"}', '2025-06-11 15:48:33.534770'),
(172, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"merchant_id\", \"value\": 1, \"giftcard_id\": \"45\"}', '2025-06-11 15:48:35.253461'),
(173, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"status\", \"value\": \"DELETED\", \"giftcard_id\": \"44\"}', '2025-06-11 16:40:07.977371'),
(174, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"status\", \"value\": \"DELETED\", \"giftcard_id\": \"44\"}', '2025-06-11 16:42:29.121638'),
(175, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"status\", \"value\": \"DELETED\", \"giftcard_id\": \"44\"}', '2025-06-11 16:45:58.997625'),
(176, 'giftcard-service', 'update_giftcard_field', 21, '{\"field\": \"status\", \"value\": \"DELETED\", \"giftcard_id\": \"44\"}', '2025-06-11 16:49:21.843273');
COMMIT;

-- ----------------------------------------------------

--
-- Database: `enig_giftcard_merchant`
--
CREATE DATABASE IF NOT EXISTS `enig_giftcard_merchant`;
USE `enig_giftcard_merchant`;

-- --------------------------------------------------------

--
-- Table structure for table `category`
--

DROP TABLE IF EXISTS `category`;
CREATE TABLE IF NOT EXISTS `category` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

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

DROP TABLE IF EXISTS `merchant`;
CREATE TABLE IF NOT EXISTS `merchant` (
  `id` int NOT NULL AUTO_INCREMENT,
  `brc_number` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `branch` varchar(255) NOT NULL,
  `contact_number` varchar(255) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `valid_period` int NOT NULL,
  `acc_number` varchar(255) NOT NULL,
  `address_number` varchar(255) NOT NULL,
  `street_name` varchar(255) NOT NULL,
  `city` varchar(255) NOT NULL,
  `district` varchar(255) NOT NULL,
  `province` varchar(255) NOT NULL,
  `country` varchar(255) NOT NULL,
  `status` varchar(255) NOT NULL,
  `acc_type` varchar(255) NOT NULL,
  `bank_name` varchar(255) NOT NULL,
  `bank_branch` varchar(255) NOT NULL,
  `acc_owner` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IDX_d5359bb1829c44c89f3804a4d3` (`brc_number`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `merchant`
--

INSERT INTO `merchant` (`id`, `brc_number`, `name`, `branch`, `contact_number`, `image`, `logo`, `valid_period`, `acc_number`, `address_number`, `street_name`, `city`, `district`, `province`, `country`, `status`, `acc_type`, `bank_name`, `bank_branch`, `acc_owner`) VALUES
(2, 'CRN A1BC22', 'Cool Planet', 'Colombo', '0771234567', '1749713963490-95853573.webp', '1749713963492-777564918.png', 180, '123456789', '178', 'Colombo - Batticaloa Hwy', 'Maharagama', 'Colombo', 'Western', 'Sri Lanka', 'ACTIVE', '', '', '', '');

-- --------------------------------------------------------

--
-- Table structure for table `merchant_category`
--

DROP TABLE IF EXISTS `merchant_category`;
CREATE TABLE IF NOT EXISTS `merchant_category` (
  `id` int NOT NULL AUTO_INCREMENT,
  `merchant_id` int DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_5bc500480db15a7ecf133d1dd97` (`merchant_id`),
  KEY `FK_71735ae332d8263c02536f01f84` (`category_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `merchant_category`
--

INSERT INTO `merchant_category` (`id`, `merchant_id`, `category_id`) VALUES
(3, 2, 1),
(4, 2, 2);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `merchant_category`
--
ALTER TABLE `merchant_category`
  ADD CONSTRAINT `FK_5bc500480db15a7ecf133d1dd97` FOREIGN KEY (`merchant_id`) REFERENCES `merchant` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `FK_71735ae332d8263c02536f01f84` FOREIGN KEY (`category_id`) REFERENCES `category` (`id`) ON DELETE CASCADE;
COMMIT;

-- -----------------------------------------------

--
-- Database: `enig_giftcard_notifications`
--
CREATE DATABASE IF NOT EXISTS `enig_giftcard_notifications`;
USE `enig_giftcard_notifications`;

-- --------------------------------------------------------

--
-- Table structure for table `notification`
--

DROP TABLE IF EXISTS `notification`;
CREATE TABLE IF NOT EXISTS `notification` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_mobile` varchar(255) NOT NULL,
  `message` varchar(255) NOT NULL,
  `isRead` tinyint NOT NULL DEFAULT '0',
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `title` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `notification`
--

INSERT INTO `notification` (`id`, `user_mobile`, `message`, `isRead`, `createdAt`, `title`) VALUES
(12, '+94768400936', 'Your account has been successfully created. Start shopping for gift cards now!', 1, '2025-06-03 15:20:52.234511', 'Great News!'),
(13, '+94768400936', 'Your gift card is ready to use. Check your receiver tab for details.', 1, '2025-06-03 15:28:15.667293', 'Purchase Successful!'),
(14, '+94768400936', 'dd, sent you a 1000.00LKR Lady J gift card. Check it out now!', 1, '2025-06-03 15:29:00.817600', 'You’ve received a gift card!'),
(15, '+94768400936', 'Your gift card is ready to use. Check your receiver tab for details.', 1, '2025-06-03 15:30:15.298541', 'Purchase Successful!');
COMMIT;

-- ---------------------------------------------------
--
-- Database: `enig_giftcard_transactions`
--
CREATE DATABASE IF NOT EXISTS `enig_giftcard_transactions`;
USE `enig_giftcard_transactions`;

-- --------------------------------------------------------

--
-- Table structure for table `transaction`
--

DROP TABLE IF EXISTS `transaction`;
CREATE TABLE IF NOT EXISTS `transaction` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sender_mobile` varchar(255) NOT NULL,
  `merchant_id` int NOT NULL,
  `amount` decimal(10,0) NOT NULL,
  `transaction_time` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `status` varchar(255) NOT NULL DEFAULT 'SUCCESS',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `transaction`
--

INSERT INTO `transaction` (`id`, `sender_mobile`, `merchant_id`, `amount`, `transaction_time`, `status`) VALUES
(22, '+94768400936', 4, 1000, '2025-06-03 15:28:15.608490', 'SUCCESS'),
(23, '+94768400936', 6, 2000, '2025-06-03 15:30:15.275136', 'SUCCESS'),
(24, '+94768400936', 5, 3000, '2025-06-11 12:13:59.878150', 'SUCCESS'),
(25, '+94768400936', 5, 2000, '2025-06-11 12:21:08.434923', 'SUCCESS');
COMMIT;

-- --------------------------------------------------
--
-- Database: `enig_giftcard_user`
--
CREATE DATABASE IF NOT EXISTS `enig_giftcard_user`;
USE `enig_giftcard_user`;

-- --------------------------------------------------------

--
-- Table structure for table `app_ratings`
--

DROP TABLE IF EXISTS `app_ratings`;
CREATE TABLE IF NOT EXISTS `app_ratings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `rating` int NOT NULL,
  `created_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `user_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_4ed97baea0d55b19138dc8aa3d3` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `app_ratings`
--

INSERT INTO `app_ratings` (`id`, `rating`, `created_at`, `user_id`) VALUES
(4, 3, '2025-06-11 05:02:29.150489', 21);

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
CREATE TABLE IF NOT EXISTS `user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `mobile_number` varchar(255) NOT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `profile_qr` text,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `otp` varchar(255) DEFAULT NULL,
  `otpExpiry` datetime DEFAULT NULL,
  `otpVerified` int DEFAULT '0',
  `status` varchar(255) DEFAULT NULL,
  `isRegistered` int NOT NULL DEFAULT '0',
  `deleted_reason` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `dob` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `first_name`, `last_name`, `mobile_number`, `profile_picture`, `profile_qr`, `email`, `password`, `otp`, `otpExpiry`, `otpVerified`, `status`, `isRegistered`, `deleted_reason`, `deleted_at`, `dob`) VALUES
(19, 'Nipun', 'Priyankara', '+94716161047', NULL, 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHQAAAB0CAYAAABUmhYnAAAAAklEQVR4AewaftIAAAKhSURBVO3BQY7cQAwEwSxC//9yeo88NTCQNF7TjIg/WGMUa5RijVKsUYo1SrFGKdYoxRqlWKMUa5RijVKsUYo1SrFGKdYoxRrl4qYkfJPKHUnoVE6S8E0qdxRrlGKNUqxRLh6m8qQk/CYqT0rCk4o1SrFGKdYoFy9LwidUPpGEvykJn1B5U7FGKdYoxRrl4j+jMlmxRinWKMUa5eI/l4RO5V9WrFGKNUqxRrl4mco3qXRJ6JLQqdyh8psUa5RijVKsUS4eloTfTKVLQqdykoTfrFijFGuUYo0Sf/APS8InVCYr1ijFGqVYo1zclIROpUvCk1Q6lU8koVM5ScKTVN5UrFGKNUqxRrm4SaVLQqdykoQTlS4JT0pCp/IJlS4Jn0hCp3JHsUYp1ijFGuXiy5LwiSScqNyRhE+odEm4Q+VJxRqlWKMUa5SLh6k8SaVLwkkSOpUuCZ9Q6ZLQqZwk4SQJncodxRqlWKMUa5T4gxuS0Kl0SehUuiTcoXJHEk5UTpLQqZwkoVN5UrFGKdYoxRrl4iaVE5UTlTuS0KncodIl4Y4kfFOxRinWKMUa5eKmJHyTSqfSJaFT6ZLQqXRJ6FROktAloVPpkvCmYo1SrFGKNcrFw1SelISTJHQqXRI6lROVLgmdypOS0KncUaxRijVKsUa5eFkSPqHypiR0KicqXRLuUHlTsUYp1ijFGuVimCScqHRJ6FS6JJyo/CbFGqVYoxRrlIthVO5IQqfSJeEkCScqbyrWKMUapVijXLxM5U0qXRJOVN6k0iXhJAmdyh3FGqVYoxRrlIuHJeGbktCpdEk4UemS0CWhU3mSypOKNUqxRinWKPEHa4xijVKsUYo1SrFGKdYoxRqlWKMUa5RijVKsUYo1SrFGKdYoxRqlWKP8AQGt+uwNzi1CAAAAAElFTkSuQmCC', 'nipun@gmail.com', '$2b$10$05Sq575eA..ITaJ.6qnjGupCU5/y5BMmXc85JcJCUuhyBRLZVA2lG', '75841', '2025-06-03 10:05:32', 1, 'ACTIVE', 1, NULL, NULL, '05-07'),
(21, 'Dahami', 'Sathsarani', '+94768400936', '1749450444135-909635358.png', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHQAAAB0CAYAAABUmhYnAAAAAklEQVR4AewaftIAAALGSURBVO3BQa7jSAwFwXyE7n/lnL/kqgBBsqdNMCL+YY1RrFGKNUqxRinWKMUapVijFGuUYo1SrFGKNUqxRinWKMUapVijFGuUi4eS8E0qXRJOVLokdConSfgmlSeKNUqxRinWKBcvU3lTEt6k0iWhUzlReVMS3lSsUYo1SrFGufiwJNyhcofKHUnoVJ5Iwh0qn1SsUYo1SrFGufhxSehUuiR0Kl0SOpVfVqxRijVKsUa5+HEqXRI6lS4JncokxRqlWKMUa5SLD1P5JpUuCSdJ6FTuUPmXFGuUYo1SrFEuXpaEb0pCp3Ki0iXhjiT8y4o1SrFGKdYoFw+p/JIk3KHyS4o1SrFGKdYoFw8loVPpknCi0iXhDpUuCZ1Kl4Q7ktCpnCShU+mScKLyRLFGKdYoxRrl4stUuiR0KnckoVPpkvCmJNyRhE6lS8KbijVKsUYp1igXL0tCp9Il4Y4knKg8oXKi0iXhROX/VKxRijVKsUa5+LAkPKHSJeEOlS4JdyShU+mScEcSPqlYoxRrlGKNcvEylS4JnUqXhC4JJypPqHRJ6FQ6lU9SeVOxRinWKMUaJf7hhyWhUzlJQqdykoROpUvCiUqXhBOVJ4o1SrFGKdYoFw8l4ZtU7kjCSRJOVLokdCpdErokdCqfVKxRijVKsUa5eJnKm5LwJpUnVLoknKh0SThReaJYoxRrlGKNcvFhSbhD5Q6VLgmdykkSOpUnVLokdCpdEt5UrFGKNUqxRrn4cUk4SUKn0ql8UxI6lTcVa5RijVKsUS6GUzlJwolKl4ROpUvCiconFWuUYo1SrFEuPkzlk1ROknCicpKETuUOlW8q1ijFGqVYo1y8LAnflIROpVO5IwknSThROUlCp/KmYo1SrFGKNUr8wxqjWKMUa5RijVKsUYo1SrFGKdYoxRqlWKMUa5RijVKsUYo1SrFGKdYo/wE2FBT/eZJvRwAAAABJRU5ErkJggg==', 'dahami@gmail.com', '$2b$10$LJ0WO5ZUC5F03Ls811awfOjqC1pYJlHaHVt0fF4qqYPdCTHxIaEJu', '92314', '2025-06-11 11:46:21', 1, 'ACTIVE', 1, '', '2025-06-08 17:22:53', '05-02'),
(29, 'Shaluka', 'Samaranayaka', '+94721142995', '1751362102974-348068701.jpg', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHQAAAB0CAYAAABUmhYnAAAAAklEQVR4AewaftIAAALQSURBVO3BQa7jSAwFwUxC97/ym7/kqgBBsqdNMML8YY1RrFGKNUqxRinWKMUapVijFGuUYo1SrFGKNUqxRinWKMUapVijFGuUi4dUvikJJyonSbhD5ZuS8ESxRinWKMUa5eJlSXiTyonKSRI6lZMknCThTSpvKtYoxRqlWKNcfJjKHUm4Iwmdyh1JeELljiR8UrFGKdYoxRrlYjiVLgmTFWuUYo1SrFEufpzKSRJOVLok/LJijVKsUYo1ysWHJeGTktCpfFMS/iXFGqVYoxRrlIuXqXyTSpeETqVLwhMq/7JijVKsUYo1ivnDICpdEjqVkyT8smKNUqxRijXKxUMqXRI6lS4JnUqXhE6lS8IdKidJeEKlS8KJSpeENxVrlGKNUqxRLl6mckcSOpUuCScqdyThRKVLwiepdEl4olijFGuUYo1y8bIkdCqdSpeEE5UuCV0SOpU7VLokdConSehUTpLQqbypWKMUa5RijXLxUBI6lSeScKJyRxJOknCShE7ljiR0Kp9UrFGKNUqxRrl4WRI6lROVLgmdykkSnlA5ScIdSfg/FWuUYo1SrFHMH36YSpeEE5UuCZ1Kl4RO5Y4kfFOxRinWKMUa5eIhlW9KQpeETuVNKidJ6FROVE6S8ESxRinWKMUa5eJlSXiTyiep3JGETqVLQqfSJaFTeVOxRinWKMUa5eLDVO5Iwh0qJ0noVLokdCp3JKFT6ZLwTcUapVijFGuUix+XhDcloVPpVLoknKicJOFNxRqlWKMUa5SLH6fSJaFT6ZLQqXRJOElCp3JHEjqVLglPFGuUYo1SrFEuPiwJn5SETuVEpUtCp3Ki0iWhU+mS0Kl8UrFGKdYoxRrl4mUq36TSJeEOlZMkdCqdSpeETqVLQqfypmKNUqxRijWK+cMao1ijFGuUYo1SrFGKNUqxRinWKMUapVijFGuUYo1SrFGKNUqxRinWKP8Bu74WDbdsbH8AAAAASUVORK5CYII=', 'admin@dd.com', '$2a$12$HP3IxCdE8ZkYi6hyNU1BO.gqj2c8aqIt2Z6TTPBX3RknM2dNz1ys2', '5250', '2025-07-17 17:04:08', 1, 'ACTIVE', 1, NULL, NULL, '06-06');

--
-- Constraints for dumped tables
--

--
-- Constraints for table `app_ratings`
--
ALTER TABLE `app_ratings`
  ADD CONSTRAINT `FK_4ed97baea0d55b19138dc8aa3d3` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE;
COMMIT;

-- ----------------------------------------------------------------

--
-- Database: `enig_giftcard`
--
CREATE DATABASE IF NOT EXISTS `enig_giftcard`;
USE `enig_giftcard`;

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

-- -----------------------------------------------
