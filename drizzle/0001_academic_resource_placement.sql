ALTER TABLE `library_resources` ADD `section` text DEFAULT 'courses' NOT NULL;--> statement-breakpoint
ALTER TABLE `library_resources` ADD `audience_language` text DEFAULT 'both' NOT NULL;