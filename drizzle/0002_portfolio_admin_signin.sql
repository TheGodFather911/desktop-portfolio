CREATE TABLE `portfolio_admin_challenges` (
	`token_hash` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`email` text NOT NULL,
	`expires_at` integer NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE INDEX `portfolio_admin_challenge_expiry` ON `portfolio_admin_challenges` (`expires_at`);--> statement-breakpoint
CREATE TABLE `portfolio_admin_rate` (
	`rate_key` text PRIMARY KEY NOT NULL,
	`window_until` integer NOT NULL,
	`attempts` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `portfolio_admin_sessions` (
	`token_hash` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`email` text NOT NULL,
	`expires_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `portfolio_admin_session_expiry` ON `portfolio_admin_sessions` (`expires_at`);