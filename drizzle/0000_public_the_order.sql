CREATE TABLE `library_announcements` (
	`id` text PRIMARY KEY NOT NULL,
	`title_fr` text NOT NULL,
	`body_fr` text NOT NULL,
	`title_ar` text DEFAULT '' NOT NULL,
	`body_ar` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `library_announcements_status_date` ON `library_announcements` (`status`,`updated_at`);--> statement-breakpoint
CREATE TABLE `library_resources` (
	`id` text PRIMARY KEY NOT NULL,
	`object_key` text NOT NULL,
	`name` text NOT NULL,
	`title` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`course` text DEFAULT '' NOT NULL,
	`size` integer NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`version` integer DEFAULT 1 NOT NULL,
	`revision` integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE INDEX `library_resources_status_date` ON `library_resources` (`status`,`created_at`);--> statement-breakpoint
CREATE TABLE `library_revisions` (
	`resource_id` text NOT NULL,
	`revision` integer NOT NULL,
	`object_key` text NOT NULL,
	`name` text NOT NULL,
	`size` integer NOT NULL,
	`created_at` text NOT NULL,
	PRIMARY KEY(`resource_id`, `revision`),
	FOREIGN KEY (`resource_id`) REFERENCES `library_resources`(`id`) ON UPDATE no action ON DELETE no action
);
