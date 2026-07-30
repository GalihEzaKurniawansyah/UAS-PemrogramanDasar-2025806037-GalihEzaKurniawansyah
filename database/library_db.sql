-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jul 29, 2026 at 03:13 PM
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
-- Table structure for table `books`
--

CREATE TABLE `books` (
  `id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `author` varchar(255) NOT NULL,
  `stock` int NOT NULL DEFAULT '0',
  `category` varchar(100) DEFAULT NULL,
  `description` text,
  `image_path` varchar(255) DEFAULT NULL
);

--
-- Dumping data for table `books`
--

INSERT INTO `books` (`id`, `title`, `author`, `stock`, `category`, `description`, `image_path`) VALUES
(1, 'To Kill a Mockingbird', 'Harper Lee', 4, 'Classic Fiction', 'A novel about the serious issues of rape and racial inequality told through the eyes of young Scout Finch.', 'uploads/1784281222227-64538477.jpg'),
(2, '1984', 'George Orwell', 8, 'Dystopian Fiction', 'A social science fiction novel and cautionary tale about the dangers of totalitarianism and mass surveillance.', NULL),
(3, 'Pride and Prejudice', 'Jane Austen', 3, 'Romance Classic', 'A romantic novel of manners that depicts the emotional development of the protagonist Elizabeth Bennet.', NULL),
(4, 'The Great Gatsby', 'F. Scott Fitzgerald', 4, 'Classic Fiction', 'A novel set in the Jazz Age that explores themes of decadence, idealism, resistance to change, and excess.', NULL),
(5, 'Clean Code', 'Robert C. Martin', 10, 'Technology', 'A handbook of agile software craftsmanship. Essential reading for developers to write better code.', NULL),
(6, 'The Pragmatic Programmer', 'Andrew Hunt and David Thomas', 7, 'Technology', 'Cut through the increasing specialization of the modern software industry to discover core processes of pragmatic software development.', NULL),
(7, 'Dune', 'Frank Herbert', 6, 'Science Fiction', 'Set in the distant future amidst a feudal interstellar society, it tells the story of young Paul Atreides.', NULL),
(8, 'The Lord of the Rings', 'J.R.R. Tolkien', 12, 'Fantasy', 'An epic high-fantasy novel began as a sequel to Tolkien\'s 1937 fantasy novel The Hobbit.', NULL),
(9, 'Sapiens: A Brief History of Humankind', 'Yuval Noah Harari', 15, 'History/Non-Fiction', 'Survey the history of humankind from the evolution of archaic human species in the Stone Age up to the twenty-first century.', NULL),
(10, 'Becoming', 'Michelle Obama', 9, 'Biography', 'The memoir of former United States First Lady Michelle Obama published in 2018.', NULL),
(11, 'The Hobbit', 'J.R.R. Tolkien', 5, 'Fantasy', 'A children\'s fantasy novel set in Middle-earth, following the quest of home-loving Bilbo Baggins.', NULL),
(12, 'Fahrenheit 451', 'Ray Bradbury', 4, 'Dystopian Fiction', 'A future American society where books are outlawed and \"firemen\" burn any that are found.', NULL),
(13, 'The Catcher in the Rye', 'J.D. Salinger', 3, 'Classic Fiction', 'A story about teenage angst and alienation in which the main character Holden Caulfield recounts a few days in his life.', NULL),
(14, 'Thinking, Fast and Slow', 'Daniel Kahneman', 9, 'Psychology/Non-Fiction', 'The book summarizes research that Kahneman conducted over decades, often in collaboration with Amos Tversky.', NULL),
(15, 'Design Patterns: Elements of Reusable Object-Oriented Software', 'Erich Gamma et al.', 5, 'Technology', 'A software engineering book describing software design patterns. A classic in the field.', NULL),
(16, 'Introduction to Algorithms', 'Thomas H. Cormen et al.', 2, 'Technology', 'A comprehensive textbook on computer algorithms, widely used in universities worldwide.', NULL),
(17, 'The Hitchhiker\'s Guide to the Galaxy', 'Douglas Adams', 6, 'Science Fiction/Comedy', 'The misadventures of the last surviving man, Arthur Dent, following the demolition of the planet Earth.', NULL),
(18, 'Brave New World', 'Aldous Huxley', 4, 'Dystopian Fiction', 'Examines a futuristic Japanese society, called the World State, that revolves around science and efficiency.', NULL),
(19, 'Crime and Punishment', 'Fyodor Dostoevsky', 3, 'Classic Fiction', 'Focuses on the mental anguish and moral dilemmas of Rodion Raskolnikov, an impoverished ex-student in Saint Petersburg.', NULL),
(20, 'The Alchemist', 'Paulo Coelho', 11, 'Fiction/Philosophy', 'An allegorical novel about a young Andalusian shepherd in his journey to the pyramids of Egypt.', NULL),
(21, 'JavaScript: The Good Parts', 'Douglas Crockford', 8, 'Technology', 'A deep dive into the truly elegant parts of the JavaScript language.', NULL),
(22, 'Refactoring', 'Martin Fowler', 5, 'Technology', 'Improving the design of existing code. A fundamental technique in agile software development.', NULL),
(23, 'Steve Jobs', 'Walter Isaacson', 4, 'Biography', 'The authorized self-titled biography of Steve Jobs.', NULL),
(24, 'Elon Musk', 'Ashlee Vance', 7, 'Biography', 'Elon Musk: Tesla, SpaceX, and the Quest for a Fantastic Future.', NULL),
(25, 'Cosmos', 'Carl Sagan', 8, 'Science/Non-Fiction', 'Explores cosmic evolution and the development of science and civilization.', NULL),
(26, 'A Brief History of Time', 'Stephen Hawking', 5, 'Science/Non-Fiction', 'Hawking writes about cosmology in non-technical terms for the masses.', NULL),
(27, 'War and Peace', 'Leo Tolstoy', 2, 'Classic Fiction', 'Broadly focuses on Napoleon\'s invasion of Russia in 1812 and follows three of the most well-known characters in literature.', NULL),
(28, 'Anna Karenina', 'Leo Tolstoy', 3, 'Romance Classic', 'A complex novel about a married aristocrat and her affair with the affluent Count Vronsky.', NULL),
(29, 'Head First Design Patterns', 'Eric Freeman & Elisabeth Robson', 6, 'Technology', 'A brain-friendly guide to building extensible and maintainable object-oriented software.', NULL),
(30, 'You Don\'t Know JS: Scope & Closures', 'Kyle Simpson', 9, 'Technology', 'Part of a series diving deep into the core mechanisms of the JavaScript language.', NULL),
(31, 'Effective Java', 'Joshua Bloch', 7, 'Technology', 'The definitive guide to Java best practices.', NULL),
(32, 'The Phoenix Project', 'Gene Kim et al.', 5, 'Technology/Novel', 'A novel about IT, DevOps, and helping your business win.', NULL),
(33, 'Foundation', 'Isaac Asimov', 4, 'Science Fiction', 'The first novel in Isaac Asimov\'s Foundation Series.', NULL),
(34, 'Hyperion', 'Dan Simmons', 3, 'Science Fiction', 'A Hugo Award-winning science fiction novel.', NULL),
(35, 'Snow Crash', 'Neal Stephenson', 5, 'Science Fiction/Cyberpunk', 'A science fiction novel that covers history, linguistics, anthropology, archaeology, religion, computer science, politics, cryptography, memetics and philosophy.', NULL),
(41, 'Test Book', 'Test Author', 10, NULL, NULL, NULL);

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
) ;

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

-- --------------------------------------------------------

--
-- Table structure for table `members`
--

CREATE TABLE `members` (
  `id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('member','admin') NOT NULL DEFAULT 'member'
) ;

--
-- Dumping data for table `members`
--

INSERT INTO `members` (`id`, `name`, `email`, `phone`, `password`, `role`) VALUES
(1, 'John Doe', 'rusdi@mail.com', '081234567890', '81dc9bdb52d04dc20036dbd8313ed055', 'admin'),
(2, 'Dimas Rizqy Pangestu', 'dimasrzqy@gmail.com', '081234567891', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(3, 'Alice Johnson', 'alice.johnson@example.com', '081234567892', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(4, 'Bob Williams', 'bob.williams@example.com', '081234567893', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(5, 'Charlie Brown', 'charlie.brown@example.com', '081234567894', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(6, 'Diana Davis', 'diana.davis@example.com', '081234567895', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(7, 'Ethan Miller', 'ethan.miller@example.com', '081234567896', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(8, 'Fiona Wilson', 'fiona.wilson@example.com', '081234567897', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(9, 'George Moore', 'george.moore@example.com', '081234567898', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(10, 'Hannah Taylor', 'hannah.taylor@example.com', '081234567899', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(11, 'Ian Anderson', 'ian.anderson@example.com', '081234567800', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(12, 'Julia Thomas', 'julia.thomas@example.com', '081234567801', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(13, 'Kevin Jackson', 'kevin.jackson@example.com', '081234567802', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(14, 'Laura White', 'laura.white@example.com', '081234567803', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(15, 'Michael Harris', 'michael.harris@example.com', '081234567804', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(16, 'Nancy Martin', 'nancy.martin@example.com', '081234567805', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(17, 'Oliver Thompson', 'oliver.thompson@example.com', '081234567806', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(18, 'Patricia Garcia', 'patricia.garcia@example.com', '081234567807', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(19, 'Quentin Martinez', 'quentin.martinez@example.com', '081234567808', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(20, 'Rachel Robinson', 'rachel.robinson@example.com', '081234567809', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(21, 'Steve Clark', 'steve.clark@example.com', '081234567810', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(22, 'Tina Rodriguez', 'tina.rodriguez@example.com', '081234567811', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(23, 'Ulysses Lewis', 'ulysses.lewis@example.com', '081234567812', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(24, 'Victoria Lee', 'victoria.lee@example.com', '081234567813', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(25, 'William Walker', 'william.walker@example.com', '081234567814', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
(32, 'Test Member', 'test.1784342548959@example.com', NULL, 'password', 'member');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `books`
--
ALTER TABLE `books`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `borrowings`
--
ALTER TABLE `borrowings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `book_id` (`book_id`),
  ADD KEY `member_id` (`member_id`);

--
-- Indexes for table `members`
--
ALTER TABLE `members`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `books`
--
ALTER TABLE `books`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=74;

--
-- AUTO_INCREMENT for table `borrowings`
--
ALTER TABLE `borrowings`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=101;

--
-- AUTO_INCREMENT for table `members`
--
ALTER TABLE `members`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=65;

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
