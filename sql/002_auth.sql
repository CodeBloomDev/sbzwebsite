-- Run after schema.sql. Safe to re-run.
-- Roles become admin and member; any existing editor accounts become members.
ALTER TABLE users MODIFY role ENUM('admin', 'editor', 'member') NOT NULL DEFAULT 'member';
UPDATE users SET role = 'member' WHERE role = 'editor';
ALTER TABLE users MODIFY role ENUM('admin', 'member') NOT NULL DEFAULT 'member';

-- token_hash is the SHA-256 of the cookie token; the raw token is never stored.
CREATE TABLE IF NOT EXISTS sessions (
  token_hash BINARY(32) NOT NULL PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX sessions_user_id (user_id),
  INDEX sessions_expires_at (expires_at),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
