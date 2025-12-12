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
-- Database: `enig_giftcard_user`
--

-- --------------------------------------------------------

--
-- Table structure for table `app_ratings`
--

CREATE TABLE `app_ratings` (
  `id` int(11) NOT NULL,
  `rating` int(1) NOT NULL,
  `created_at` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
  `user_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `mobile_number` varchar(255) NOT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `profile_qr` text DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `otp` varchar(255) DEFAULT NULL,
  `otpExpiry` datetime DEFAULT NULL,
  `otpVerified` int(11) DEFAULT 0,
  `status` varchar(255) DEFAULT NULL,
  `isRegistered` int(11) NOT NULL DEFAULT 0,
  `deleted_reason` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `dob` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `first_name`, `last_name`, `mobile_number`, `profile_picture`, `profile_qr`, `email`, `password`, `otp`, `otpExpiry`, `otpVerified`, `status`, `isRegistered`, `deleted_reason`, `deleted_at`, `dob`) VALUES
(27, NULL, NULL, '+947785488', NULL, NULL, NULL, NULL, '39691', '2025-06-13 15:12:04', 0, NULL, 0, NULL, NULL, NULL),
(28, NULL, NULL, '+94788431215', NULL, NULL, NULL, NULL, '44304', '2025-06-15 06:01:30', 0, NULL, 0, NULL, NULL, NULL),
(29, 'Shaluka', 'Samaranayaka', '+94777510322', '1751362102974-348068701.jpg', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHQAAAB0CAYAAABUmhYnAAAAAklEQVR4AewaftIAAALQSURBVO3BQa7jSAwFwUxC97/ym7/kqgBBsqdNMML8YY1RrFGKNUqxRinWKMUapVijFGuUYo1SrFGKNUqxRinWKMUapVijFGuUi4dUvikJJyonSbhD5ZuS8ESxRinWKMUa5eJlSXiTyonKSRI6lZMknCThTSpvKtYoxRqlWKNcfJjKHUm4Iwmdyh1JeELljiR8UrFGKdYoxRrlYjiVLgmTFWuUYo1SrFEufpzKSRJOVLok/LJijVKsUYo1ysWHJeGTktCpfFMS/iXFGqVYoxRrlIuXqXyTSpeETqVLwhMq/7JijVKsUYo1ivnDICpdEjqVkyT8smKNUqxRijXKxUMqXRI6lS4JnUqXhE6lS8IdKidJeEKlS8KJSpeENxVrlGKNUqxRLl6mckcSOpUuCScqdyThRKVLwiepdEl4olijFGuUYo1y8bIkdCqdSpeEE5UuCV0SOpU7VLokdConSehUTpLQqbypWKMUa5RijXLxUBI6lSeScKJyRxJOknCShE7ljiR0Kp9UrFGKNUqxRrl4WRI6lROVLgmdykkSnlA5ScIdSfg/FWuUYo1SrFHMH36YSpeEE5UuCZ1Kl4RO5Y4kfFOxRinWKMUa5eIhlW9KQpeETuVNKidJ6FROVE6S8ESxRinWKMUa5eJlSXiTyiep3JGETqVLQqfSJaFTeVOxRinWKMUa5eLDVO5Iwh0qJ0noVLokdCp3JKFT6ZLwTcUapVijFGuUix+XhDcloVPpVLoknKicJOFNxRqlWKMUa5SLH6fSJaFT6ZLQqXRJOElCp3JHEjqVLglPFGuUYo1SrFEuPiwJn5SETuVEpUtCp3Ki0iWhU+mS0Kl8UrFGKdYoxRrl4mUq36TSJeEOlZMkdCqdSpeETqVLQqfypmKNUqxRijWK+cMao1ijFGuUYo1SrFGKNUqxRinWKMUapVijFGuUYo1SrFGKNUqxRinWKP8Bu74WDbdsbH8AAAAASUVORK5CYII=', 'admin@dd.com', '$2b$10$PlekiTqV0L2v4v19N6Ii0uJ2E6teMS.3onrMY5CcYbhgJxFYOuXI2', '5250', '2025-07-17 17:04:08', 1, 'ACTIVE', 1, NULL, NULL, '06-06'),
(31, NULL, NULL, '+94964256123', NULL, NULL, NULL, NULL, '7250', '2025-07-01 12:01:51', 1, NULL, 0, NULL, NULL, NULL),
(34, 'Nipun', 'Priyankara', '+94716161047', '1753379403271-959686705.webp', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHQAAAB0CAYAAABUmhYnAAAAAklEQVR4AewaftIAAAKhSURBVO3BQY7cQAwEwSxC//9yeo88NTCQNF7TjIg/WGMUa5RijVKsUYo1SrFGKdYoxRqlWKMUa5RijVKsUYo1SrFGKdYoxRrl4qYkfJPKHUnoVE6S8E0qdxRrlGKNUqxRLh6m8qQk/CYqT0rCk4o1SrFGKdYoFy9LwidUPpGEvykJn1B5U7FGKdYoxRrl4j+jMlmxRinWKMUa5eI/l4RO5V9WrFGKNUqxRrl4mco3qXRJ6JLQqdyh8psUa5RijVKsUS4eloTfTKVLQqdykoTfrFijFGuUYo0Sf/APS8InVCYr1ijFGqVYo1zclIROpUvCk1Q6lU8koVM5ScKTVN5UrFGKNUqxRrm4SaVLQqdykoQTlS4JT0pCp/IJlS4Jn0hCp3JHsUYp1ijFGuXiy5LwiSScqNyRhE+odEm4Q+VJxRqlWKMUa5SLh6k8SaVLwkkSOpUuCZ9Q6ZLQqZwk4SQJncodxRqlWKMUa5T4gxuS0Kl0SehUuiTcoXJHEk5UTpLQqZwkoVN5UrFGKdYoxRrl4iaVE5UTlTuS0KncodIl4Y4kfFOxRinWKMUa5eKmJHyTSqfSJaFT6ZLQqXRJ6FROktAloVPpkvCmYo1SrFGKNcrFw1SelISTJHQqXRI6lROVLgmdypOS0KncUaxRijVKsUa5eFkSPqHypiR0KicqXRLuUHlTsUYp1ijFGuVimCScqHRJ6FS6JJyo/CbFGqVYoxRrlIthVO5IQqfSJeEkCScqbyrWKMUapVijXLxM5U0qXRJOVN6k0iXhJAmdyh3FGqVYoxRrlIuHJeGbktCpdEk4UemS0CWhU3mSypOKNUqxRinWKPEHa4xijVKsUYo1SrFGKdYoxRqlWKMUa5RijVKsUYo1SrFGKdYoxRqlWKP8AQGt+uwNzi1CAAAAAElFTkSuQmCC', NULL, '$2b$10$pRl24sIPW.upCnYTwtfoR.aDKxaYGKTPa1QIMP2nQ6JLf2Tt.mJhS', '5471', '2025-08-06 21:15:38', 1, 'ACTIVE', 1, NULL, NULL, '11-24'),
(35, 'Priya', 'Amara', '+940716161047', '1753380003321-93809991.png', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHQAAAB0CAYAAABUmhYnAAAAAklEQVR4AewaftIAAALLSURBVO3BQYrkUAwFwUzh+1/5TS+1MnzsKqaEIswf1hjFGqVYoxRrlGKNUqxRijVKsUYp1ijFGqVYoxRrlGKNUqxRijVKsUa5eEjlm5JwR+WJJHQq35SEJ4o1SrFGKdYoFy9LwptU7qg8kYQTSXiTypuKNUqxRinWKBcfpnIiCSeS0Kl0SehUOpUuCSdUTiThk4o1SrFGKdYoF8Mk4UQSJinWKMUapVijXPw4lTtJ6JLQqXRJ+GXFGqVYoxRrlIsPS8InJaFT6VS6JLwpCf+TYo1SrFGKNcrFy1S+SaVLQqfyJpX/WbFGKdYoxRrF/GEwlRNJ+GXFGqVYoxRrlIuHVLokdCpdEjqVLgmdSpeEE0noVLokPKHSJeGOSpeENxVrlGKNUqxRzB9epHIiCSdUuiR0Kl0SnlA5kYQ7KneS8ESxRinWKMUa5eIhlTtJ6FQ6lS4JnUqXhE6lS0Kn0iWhU+mScCcJnUqncicJncqbijVKsUYp1igXDyWhU+lU7iThThI6lTsqJ5LwSUnoVD6pWKMUa5RijXLxkEqXhE7lCZUTSTih0iXhRBL+J8UapVijFGsU84cfpnInCZ1Kl4ROpUtCp3IiCd9UrFGKNUqxRrl4SOWbktAl4U1JOJGETuWOyp0kPFGsUYo1SrFGuXhZEt6k8kkqb0pCp9IloVN5U7FGKdYoxRrl4sNUTiThhMoTSbijckKlS8I3FWuUYo1SrFEuflwSOpUuCZ3KiSR0KidU7iThTcUapVijFGuUix+nckelS0Kn0iWhU+mS0KmcSEKn0iXhiWKNUqxRijXKxYcl4ZOS0Kk8odIloVPpktCpdEnoVD6pWKMUa5RijXLxMpVvUumS0Kl0Kl0SnlDpktCpdEnoVN5UrFGKNUqxRjF/WGMUa5RijVKsUYo1SrFGKdYoxRqlWKMUa5RijVKsUYo1SrFGKdYoxRrlH4m0FAxxb9+SAAAAAElFTkSuQmCC', NULL, '$2b$10$PWzGeujZFeY8zG/P6TiDfOCX1LeFgwq7FSss3DgLVpNmXb4pT27Iu', '8610', '2025-07-24 19:59:11', 1, 'ACTIVE', 1, NULL, NULL, '01-01'),
(36, NULL, NULL, '+9471616047', NULL, NULL, NULL, NULL, '9588', '2025-08-06 21:13:27', 1, NULL, 0, NULL, NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `app_ratings`
--
ALTER TABLE `app_ratings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK_4ed97baea0d55b19138dc8aa3d3` (`user_id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `app_ratings`
--
ALTER TABLE `app_ratings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `app_ratings`
--
ALTER TABLE `app_ratings`
  ADD CONSTRAINT `FK_4ed97baea0d55b19138dc8aa3d3` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
