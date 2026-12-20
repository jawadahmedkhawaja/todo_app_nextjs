CREATE TABLE `tasks_table` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`is_completed` bool DEFAULT false NOT NULL
);
