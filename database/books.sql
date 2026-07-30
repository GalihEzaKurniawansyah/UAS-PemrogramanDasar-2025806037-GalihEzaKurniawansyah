-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jul 29, 2026 at 03:02 PM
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

--
-- Indexes for dumped tables
--

--
-- Indexes for table `books`
--
ALTER TABLE `books`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `books`
--
ALTER TABLE `books`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=74;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
