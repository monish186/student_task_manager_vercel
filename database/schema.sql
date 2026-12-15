CREATE DATABASE IF NOT EXISTS student_task_manager
  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

USE student_task_manager;

CREATE TABLE IF NOT EXISTS tasks (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(100) NOT NULL,
  description TEXT,
  priority    ENUM('Low', 'Medium', 'High') NOT NULL DEFAULT 'Medium',
  status      ENUM('Pending', 'Completed') NOT NULL DEFAULT 'Pending',
  due_date    DATE,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tasks (title, description, priority, status, due_date) VALUES
('Finish maths assignment', 'Solve exercises 5.1 to 5.3', 'High', 'Pending', '2026-12-18'),
('Prepare DBMS notes', 'Revise normalization and joins', 'Medium', 'Pending', '2026-12-21'),
('Submit lab record', 'Get it signed by the lab in-charge', 'High', 'Completed', '2026-12-11'),
('Read English chapter', 'Chapter 4 before class', 'Low', 'Pending', NULL),
('Register for workshop', 'React workshop by the coding club', 'Low', 'Completed', '2026-12-10');
