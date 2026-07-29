CREATE DATABASE IF NOT EXISTS library_db;
USE library_db;

-- Table構造 untuk tabel `borrowings`
DROP TABLE IF EXISTS `borrowings`;
-- Table構造 untuk tabel `books`
DROP TABLE IF EXISTS `books`;
-- Table構造 untuk tabel `members`
DROP TABLE IF EXISTS `members`;

CREATE TABLE `books` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `author` varchar(255) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `category` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dumping data untuk tabel `books`
-- Menambahkan 35 buku dengan berbagai genre dan stok
INSERT INTO `books` (`title`, `author`, `stock`, `category`, `description`, `image_path`) VALUES
('To Kill a Mockingbird', 'Harper Lee', 5, 'Classic Fiction', 'A novel about the serious issues of rape and racial inequality told through the eyes of young Scout Finch.', NULL),
('1984', 'George Orwell', 8, 'Dystopian Fiction', 'A social science fiction novel and cautionary tale about the dangers of totalitarianism and mass surveillance.', NULL),
('Pride and Prejudice', 'Jane Austen', 3, 'Romance Classic', 'A romantic novel of manners that depicts the emotional development of the protagonist Elizabeth Bennet.', NULL),
('The Great Gatsby', 'F. Scott Fitzgerald', 4, 'Classic Fiction', 'A novel set in the Jazz Age that explores themes of decadence, idealism, resistance to change, and excess.', NULL),
('Clean Code', 'Robert C. Martin', 10, 'Technology', 'A handbook of agile software craftsmanship. Essential reading for developers to write better code.', NULL),
('The Pragmatic Programmer', 'Andrew Hunt and David Thomas', 7, 'Technology', 'Cut through the increasing specialization of the modern software industry to discover core processes of pragmatic software development.', NULL),
('Dune', 'Frank Herbert', 6, 'Science Fiction', 'Set in the distant future amidst a feudal interstellar society, it tells the story of young Paul Atreides.', NULL),
('The Lord of the Rings', 'J.R.R. Tolkien', 12, 'Fantasy', 'An epic high-fantasy novel began as a sequel to Tolkien\'s 1937 fantasy novel The Hobbit.', NULL),
('Sapiens: A Brief History of Humankind', 'Yuval Noah Harari', 15, 'History/Non-Fiction', 'Survey the history of humankind from the evolution of archaic human species in the Stone Age up to the twenty-first century.', NULL),
('Becoming', 'Michelle Obama', 9, 'Biography', 'The memoir of former United States First Lady Michelle Obama published in 2018.', NULL),
('The Hobbit', 'J.R.R. Tolkien', 5, 'Fantasy', 'A children\'s fantasy novel set in Middle-earth, following the quest of home-loving Bilbo Baggins.', NULL),
('Fahrenheit 451', 'Ray Bradbury', 4, 'Dystopian Fiction', 'A future American society where books are outlawed and "firemen" burn any that are found.', NULL),
('The Catcher in the Rye', 'J.D. Salinger', 3, 'Classic Fiction', 'A story about teenage angst and alienation in which the main character Holden Caulfield recounts a few days in his life.', NULL),
('Thinking, Fast and Slow', 'Daniel Kahneman', 8, 'Psychology/Non-Fiction', 'The book summarizes research that Kahneman conducted over decades, often in collaboration with Amos Tversky.', NULL),
('Design Patterns: Elements of Reusable Object-Oriented Software', 'Erich Gamma et al.', 5, 'Technology', 'A software engineering book describing software design patterns. A classic in the field.', NULL),
('Introduction to Algorithms', 'Thomas H. Cormen et al.', 2, 'Technology', 'A comprehensive textbook on computer algorithms, widely used in universities worldwide.', NULL),
('The Hitchhiker\'s Guide to the Galaxy', 'Douglas Adams', 6, 'Science Fiction/Comedy', 'The misadventures of the last surviving man, Arthur Dent, following the demolition of the planet Earth.', NULL),
('Brave New World', 'Aldous Huxley', 4, 'Dystopian Fiction', 'Examines a futuristic Japanese society, called the World State, that revolves around science and efficiency.', NULL),
('Crime and Punishment', 'Fyodor Dostoevsky', 3, 'Classic Fiction', 'Focuses on the mental anguish and moral dilemmas of Rodion Raskolnikov, an impoverished ex-student in Saint Petersburg.', NULL),
('The Alchemist', 'Paulo Coelho', 11, 'Fiction/Philosophy', 'An allegorical novel about a young Andalusian shepherd in his journey to the pyramids of Egypt.', NULL),
('JavaScript: The Good Parts', 'Douglas Crockford', 7, 'Technology', 'A deep dive into the truly elegant parts of the JavaScript language.', NULL),
('Refactoring', 'Martin Fowler', 5, 'Technology', 'Improving the design of existing code. A fundamental technique in agile software development.', NULL),
('Steve Jobs', 'Walter Isaacson', 4, 'Biography', 'The authorized self-titled biography of Steve Jobs.', NULL),
('Elon Musk', 'Ashlee Vance', 6, 'Biography', 'Elon Musk: Tesla, SpaceX, and the Quest for a Fantastic Future.', NULL),
('Cosmos', 'Carl Sagan', 8, 'Science/Non-Fiction', 'Explores cosmic evolution and the development of science and civilization.', NULL),
('A Brief History of Time', 'Stephen Hawking', 5, 'Science/Non-Fiction', 'Hawking writes about cosmology in non-technical terms for the masses.', NULL),
('War and Peace', 'Leo Tolstoy', 2, 'Classic Fiction', 'Broadly focuses on Napoleon\'s invasion of Russia in 1812 and follows three of the most well-known characters in literature.', NULL),
('Anna Karenina', 'Leo Tolstoy', 3, 'Romance Classic', 'A complex novel about a married aristocrat and her affair with the affluent Count Vronsky.', NULL),
('Head First Design Patterns', 'Eric Freeman & Elisabeth Robson', 6, 'Technology', 'A brain-friendly guide to building extensible and maintainable object-oriented software.', NULL),
('You Don\'t Know JS: Scope & Closures', 'Kyle Simpson', 9, 'Technology', 'Part of a series diving deep into the core mechanisms of the JavaScript language.', NULL),
('Effective Java', 'Joshua Bloch', 7, 'Technology', 'The definitive guide to Java best practices.', NULL),
('The Phoenix Project', 'Gene Kim et al.', 5, 'Technology/Novel', 'A novel about IT, DevOps, and helping your business win.', NULL),
('Foundation', 'Isaac Asimov', 4, 'Science Fiction', 'The first novel in Isaac Asimov\'s Foundation Series.', NULL),
('Hyperion', 'Dan Simmons', 3, 'Science Fiction', 'A Hugo Award-winning science fiction novel.', NULL),
('Snow Crash', 'Neal Stephenson', 4, 'Science Fiction/Cyberpunk', 'A science fiction novel that covers history, linguistics, anthropology, archaeology, religion, computer science, politics, cryptography, memetics and philosophy.', NULL);


-- Table構造 untuk tabel `members`
DROP TABLE IF EXISTS `members`;
CREATE TABLE `members` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('member','admin') NOT NULL DEFAULT 'member',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dumping data untuk tabel `members`
-- Menambahkan 25 anggota dengan password default (MD5 dari '1234') dan role
INSERT INTO `members` (`name`, `email`, `phone`, `password`, `role`) VALUES
('John Doe', 'john.doe@example.com', '081234567890', '81dc9bdb52d04dc20036dbd8313ed055', 'admin'),
('Jane Smith', 'jane.smith@example.com', '081234567891', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Alice Johnson', 'alice.johnson@example.com', '081234567892', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Bob Williams', 'bob.williams@example.com', '081234567893', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Charlie Brown', 'charlie.brown@example.com', '081234567894', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Diana Davis', 'diana.davis@example.com', '081234567895', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Ethan Miller', 'ethan.miller@example.com', '081234567896', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Fiona Wilson', 'fiona.wilson@example.com', '081234567897', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('George Moore', 'george.moore@example.com', '081234567898', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Hannah Taylor', 'hannah.taylor@example.com', '081234567899', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Ian Anderson', 'ian.anderson@example.com', '081234567800', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Julia Thomas', 'julia.thomas@example.com', '081234567801', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Kevin Jackson', 'kevin.jackson@example.com', '081234567802', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Laura White', 'laura.white@example.com', '081234567803', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Michael Harris', 'michael.harris@example.com', '081234567804', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Nancy Martin', 'nancy.martin@example.com', '081234567805', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Oliver Thompson', 'oliver.thompson@example.com', '081234567806', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Patricia Garcia', 'patricia.garcia@example.com', '081234567807', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Quentin Martinez', 'quentin.martinez@example.com', '081234567808', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Rachel Robinson', 'rachel.robinson@example.com', '081234567809', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Steve Clark', 'steve.clark@example.com', '081234567810', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Tina Rodriguez', 'tina.rodriguez@example.com', '081234567811', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Ulysses Lewis', 'ulysses.lewis@example.com', '081234567812', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('Victoria Lee', 'victoria.lee@example.com', '081234567813', '81dc9bdb52d04dc20036dbd8313ed055', 'member'),
('William Walker', 'william.walker@example.com', '081234567814', '81dc9bdb52d04dc20036dbd8313ed055', 'member');


-- Table構造 untuk tabel `borrowings`
DROP TABLE IF EXISTS `borrowings`;
CREATE TABLE `borrowings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `book_id` int(11) NOT NULL,
  `member_id` int(11) NOT NULL,
  `borrow_date` date DEFAULT NULL,
  `return_date` date DEFAULT NULL,
  `status` enum('requested','borrowed','returned','rejected') NOT NULL DEFAULT 'requested',
  `duration_days` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `book_id` (`book_id`),
  KEY `member_id` (`member_id`),
  CONSTRAINT `borrowings_ibfk_1` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`),
  CONSTRAINT `borrowings_ibfk_2` FOREIGN KEY (`member_id`) REFERENCES `members` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dumping data untuk tabel `borrowings`
-- Menambahkan 50 data peminjaman (campuran yang sudah kembali dan belum)
-- Asumsi tanggal hari ini adalah pertengahan 2026 berdasarkan environment
INSERT INTO `borrowings` (`book_id`, `member_id`, `borrow_date`, `return_date`, `status`, `duration_days`) VALUES
-- Data lama yang sudah dikembalikan (awal 2026) - Durasi diisi secara acak 7 atau 14 hari
(1, 1, '2026-01-05', '2026-01-12', 'returned', 7),
(5, 3, '2026-01-10', '2026-01-24', 'returned', 14),
(2, 2, '2026-01-15', '2026-01-18', 'returned', 3),
(10, 5, '2026-02-01', '2026-02-15', 'returned', 14),
(15, 4, '2026-02-05', '2026-02-20', 'returned', 15),
(8, 10, '2026-02-10', '2026-02-17', 'returned', 7),
(3, 12, '2026-02-20', '2026-03-01', 'returned', 9),
(20, 8, '2026-03-01', '2026-03-10', 'returned', 9),
(25, 15, '2026-03-05', '2026-03-12', 'returned', 7),
(7, 1, '2026-03-15', '2026-03-22', 'returned', 7),
(30, 20, '2026-03-20', '2026-04-03', 'returned', 14),
(22, 18, '2026-04-01', '2026-04-08', 'returned', 7),
(12, 22, '2026-04-10', '2026-04-24', 'returned', 14),
(4, 6, '2026-04-15', '2026-04-19', 'returned', 4),
(9, 25, '2026-05-01', '2026-05-15', 'returned', 14),
(18, 14, '2026-05-05', '2026-05-12', 'returned', 7),
(11, 9, '2026-05-10', '2026-05-20', 'returned', 10),
(6, 11, '2026-05-15', '2026-05-22', 'returned', 7),
(28, 7, '2026-05-20', '2026-06-03', 'returned', 14),
(33, 23, '2026-05-25', '2026-06-01', 'returned', 7),
(19, 16, '2026-06-01', '2026-06-15', 'returned', 14),
(24, 13, '2026-06-05', '2026-06-12', 'returned', 7),
(31, 2, '2026-06-10', '2026-06-17', 'returned', 7),
(14, 17, '2026-06-15', '2026-06-29', 'returned', 14),
(21, 19, '2026-06-20', '2026-06-27', 'returned', 7),

-- Data peminjaman yang masih aktif (belum dikembalikan, return_date NULL)
-- Asumsi bulan Juli 2026. Status 'borrowed'. Durasi permintaan acak.
(1, 5, '2026-07-01', NULL, 'borrowed', 14),
(5, 10, '2026-07-02', NULL, 'borrowed', 7),
(35, 2, '2026-07-03', NULL, 'borrowed', 10),
(3, 24, '2026-07-05', NULL, 'borrowed', 14),
(8, 8, '2026-07-05', NULL, 'borrowed', 7),
(12, 1, '2026-07-07', NULL, 'borrowed', 14),
(20, 15, '2026-07-08', NULL, 'borrowed', 7),
(25, 3, '2026-07-10', NULL, 'borrowed', 7),
(30, 12, '2026-07-10', NULL, 'borrowed', 14),
(22, 20, '2026-07-11', NULL, 'borrowed', 7),
(7, 22, '2026-07-12', NULL, 'borrowed', 14),
(9, 4, '2026-07-13', NULL, 'borrowed', 7),
(15, 18, '2026-07-14', NULL, 'borrowed', 14),
(33, 6, '2026-07-14', NULL, 'borrowed', 7),
(18, 25, '2026-07-15', NULL, 'borrowed', 14),
(4, 9, '2026-07-15', NULL, 'borrowed', 7),
(2, 14, '2026-07-15', NULL, 'borrowed', 14),
(11, 11, '2026-07-16', NULL, 'borrowed', 7),
(28, 7, '2026-07-16', NULL, 'borrowed', 14),
(6, 23, '2026-07-17', NULL, 'borrowed', 7),
(19, 16, '2026-07-17', NULL, 'borrowed', 14),
(31, 13, '2026-07-17', NULL, 'borrowed', 7),
(14, 17, '2026-07-17', NULL, 'borrowed', 14),
(21, 19, '2026-07-17', NULL, 'borrowed', 7),
(24, 21, '2026-07-17', NULL, 'borrowed', 14);

-- Menambahkan beberapa data dummy untuk status 'requested' agar bisa di-tes
INSERT INTO `borrowings` (`book_id`, `member_id`, `borrow_date`, `return_date`, `status`, `duration_days`) VALUES
(1, 2, NULL, NULL, 'requested', 7),
(2, 3, NULL, NULL, 'requested', 14),
(3, 4, NULL, NULL, 'requested', 5);

-- Table struktur untuk tabel `book_ratings` (fitur rating buku)
-- Lihat juga migrations/add_book_ratings.sql untuk instalasi terpisah di database yang sudah ada
DROP TABLE IF EXISTS `book_ratings`;
CREATE TABLE `book_ratings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `book_id` int(11) NOT NULL,
  `member_id` int(11) NOT NULL,
  `rating` tinyint(1) NOT NULL,
  `review` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_book_member` (`book_id`, `member_id`),
  CONSTRAINT `fk_rating_book` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_rating_member` FOREIGN KEY (`member_id`) REFERENCES `members` (`id`) ON DELETE CASCADE,
  CONSTRAINT `chk_rating_range` CHECK (`rating` BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Beberapa data dummy rating agar fitur langsung bisa dilihat hasilnya
INSERT INTO `book_ratings` (`book_id`, `member_id`, `rating`, `review`) VALUES
(1, 2, 5, 'A timeless classic, beautifully written.'),
(1, 3, 4, 'Powerful story, a bit slow in the middle.'),
(2, 4, 5, 'Chillingly relevant even today.'),
(5, 2, 5, 'Every developer should read this book.'),
(5, 5, 4, 'Great principles, some examples feel dated.'),
(7, 3, 5, 'An incredible sci-fi masterpiece.'),
(8, 6, 5, 'The best fantasy series ever written.'),
(10, 7, 4, 'Inspiring memoir.');
