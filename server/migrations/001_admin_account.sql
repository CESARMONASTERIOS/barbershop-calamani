CREATE TABLE IF NOT EXISTS admin_account (
  id            SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  username      VARCHAR(40) NOT NULL UNIQUE,
  password_salt CHAR(32) NOT NULL,
  password_hash CHAR(128) NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
