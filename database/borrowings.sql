-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jul 29, 2026 at 02:50 PM
-- Server version: 8.0.46-0ubuntu0.24.04.3
-- PHP Version: 8.3.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `library_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `borrowings`
--

CREATE TABLE `borrowings` (
  `id` int NOT NULL,
  `book_id` int NOT NULL,
  `member_id` int NOT NULL,
  `borrow_date` date DEFAULT NULL,
  `return_date` date DEFAULT NULL,
  `status` enum('requested','borrowed','returned') NOT NULL DEFAULT 'requested',
  `duration_days` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `borrowings`
--

INSERT INTO `borrowings` (`id`, `book_id`, `member_id`, `borrow_date`, `return_date`, `status`, `duration_days`) VALUES
(1, 1, 1, '2026-01-05', '2026-01-12', 'returned', 7),
(2, 5, 3, '2026-01-10', '2026-01-24', 'returned', 14),
(3, 2, 2, '2026-01-15', '2026-01-18', 'returned', 3),
(4, 10, 5, '2026-02-01', '2026-02-15', 'returned', 14),
(5, 15, 4, '2026-02-05', '2026-02-20', 'returned', 15),
(6, 8, 10, '2026-02-10', '2026-02-17', 'returned', 7),
(7, 3, 12, '2026-02-20', '2026-03-01', 'returned', 9),
(8, 20, 8, '2026-03-01', '2026-03-10', 'returned', 9),
(9, 25, 15, '2026-03-05', '2026-03-12', 'returned', 7),
(10, 7, 1, '2026-03-15', '2026-03-22', 'returned', 7),
(11, 30, 20, '2026-03-20', '2026-04-03', 'returned', 14),
(12, 22, 18, '2026-04-01', '2026-04-08', 'returned', 7),
(13, 12, 22, '2026-04-10', '2026-04-24', 'returned', 14),
(14, 4, 6, '2026-04-15', '2026-04-19', 'returned', 4),
(15, 9, 25, '2026-05-01', '2026-05-15', 'returned', 14),
(16, 18, 14, '2026-05-05', '2026-05-12', 'returned', 7),
(17, 11, 9, '2026-05-10', '2026-05-20', 'returned', 10),
(18, 6, 11, '2026-05-15', '2026-05-22', 'returned', 7),
(19, 28, 7, '2026-05-20', '2026-06-03', 'returned', 14),
(20, 33, 23, '2026-05-25', '2026-06-01', 'returned', 7),
(21, 19, 16, '2026-06-01', '2026-06-15', 'returned', 14),
(22, 24, 13, '2026-06-05', '2026-06-12', 'returned', 7),
(23, 31, 2, '2026-06-10', '2026-06-17', 'returned', 7),
(24, 14, 17, '2026-06-15', '2026-06-29', 'returned', 14),
(25, 21, 19, '2026-06-20', '2026-06-27', 'returned', 7),
(26, 1, 5, '2026-07-01', '2026-07-18', 'returned', 14),
(27, 5, 10, '2026-07-02', NULL, 'borrowed', 7),
(28, 35, 2, '2026-07-03', '2026-07-17', 'returned', 10),
(29, 3, 24, '2026-07-05', NULL, 'borrowed', 14),
(30, 8, 8, '2026-07-05', NULL, 'borrowed', 7),
(31, 12, 1, '2026-07-07', NULL, 'borrowed', 14),
(32, 20, 15, '2026-07-08', NULL, 'borrowed', 7),
(33, 25, 3, '2026-07-10', NULL, 'borrowed', 7),
(34, 30, 12, '2026-07-10', NULL, 'borrowed', 14),
(35, 22, 20, '2026-07-11', NULL, 'borrowed', 7),
(36, 7, 22, '2026-07-12', NULL, 'borrowed', 14),
(37, 9, 4, '2026-07-13', NULL, 'borrowed', 7),
(38, 15, 18, '2026-07-14', NULL, 'borrowed', 14),
(39, 33, 6, '2026-07-14', NULL, 'borrowed', 7),
(40, 18, 25, '2026-07-15', NULL, 'borrowed', 14),
(41, 4, 9, '2026-07-15', NULL, 'borrowed', 7),
(42, 2, 14, '2026-07-15', NULL, 'borrowed', 14),
(43, 11, 11, '2026-07-16', NULL, 'borrowed', 7),
(44, 28, 7, '2026-07-16', NULL, 'borrowed', 14),
(45, 6, 23, '2026-07-17', NULL, 'borrowed', 7),
(46, 19, 16, '2026-07-17', NULL, 'borrowed', 14),
(47, 31, 13, '2026-07-17', NULL, 'borrowed', 7),
(48, 14, 17, '2026-07-17', '2026-07-18', 'returned', 14),
(49, 21, 19, '2026-07-17', '2026-07-18', 'returned', 7),
(50, 24, 21, '2026-07-17', '2026-07-18', 'returned', 14),
(52, 2, 3, NULL, NULL, 'requested', 14),
(53, 3, 4, NULL, NULL, 'requested', 5),
(54, 1, 2, '2026-07-17', '2026-07-17', 'returned', NULL),
(55, 2, 2, '2026-07-17', '2026-07-17', 'returned', NULL),
(56, 3, 2, '2026-07-17', '2026-07-17', 'returned', NULL),
(57, 1, 2, '2026-07-17', '2026-07-17', 'returned', NULL),
(59, 1, 2, '2026-07-17', '2026-07-24', 'returned', 7),
(60, 1, 2, '2026-07-18', '2026-07-25', 'returned', 7),
(61, 2, 2, '2026-07-18', '2026-07-18', 'returned', 7),
(62, 1, 2, '2026-07-18', '2026-07-18', 'returned', 7),
(68, 41, 32, '2026-07-18', NULL, 'borrowed', 7);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `borrowings`
--
ALTER TABLE `borrowings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `book_id` (`book_id`),
  ADD KEY `member_id` (`member_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `borrowings`
--
ALTER TABLE `borrowings`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=101;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `borrowings`
--
ALTER TABLE `borrowings`
  ADD CONSTRAINT `borrowings_ibfk_1` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`),
  ADD CONSTRAINT `borrowings_ibfk_2` FOREIGN KEY (`member_id`) REFERENCES `members` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
