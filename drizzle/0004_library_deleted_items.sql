CREATE TABLE `library_deleted_items` (
	`kind` text NOT NULL,
	`item_id` text NOT NULL,
	PRIMARY KEY(`kind`, `item_id`)
);
