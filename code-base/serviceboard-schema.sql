CREATE TABLE accounts (
  handle VARCHAR(25) PRIMARY KEY CHECK (handle = lower(handle)),
  name TEXT UNIQUE NOT NULL,
  industry TEXT NOT NULL,
  city TEXT NOT NULL,
  service_tier TEXT NOT NULL
    CHECK (service_tier IN ('basic', 'priority', 'enterprise')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE users (
  username VARCHAR(25) PRIMARY KEY,
  password TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL
    CHECK (position('@' IN email) > 1),
  role TEXT NOT NULL
    CHECK (role IN ('technician', 'dispatcher', 'manager', 'admin')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE sites (
  id SERIAL PRIMARY KEY,
  account_handle VARCHAR(25) NOT NULL
    REFERENCES accounts ON DELETE CASCADE,
  label TEXT NOT NULL,
  city TEXT NOT NULL,
  state CHAR(2) NOT NULL,
  timezone TEXT NOT NULL DEFAULT 'America/Toronto',
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE work_orders (
  id SERIAL PRIMARY KEY,
  site_id INTEGER NOT NULL
    REFERENCES sites ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'scheduled', 'in_progress', 'blocked', 'completed', 'cancelled')),
  priority TEXT NOT NULL DEFAULT 'normal'
    CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  opened_by VARCHAR(25) NOT NULL
    REFERENCES users,
  assigned_to VARCHAR(25)
    REFERENCES users,
  due_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE work_order_notes (
  id SERIAL PRIMARY KEY,
  work_order_id INTEGER NOT NULL
    REFERENCES work_orders ON DELETE CASCADE,
  author_username VARCHAR(25) NOT NULL
    REFERENCES users,
  body TEXT NOT NULL
    CHECK (char_length(trim(body)) > 0),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE work_order_events (
  id SERIAL PRIMARY KEY,
  work_order_id INTEGER NOT NULL
    REFERENCES work_orders ON DELETE CASCADE,
  actor_username VARCHAR(25) NOT NULL
    REFERENCES users,
  event_type TEXT NOT NULL
    CHECK (event_type IN ('created', 'updated', 'status_changed', 'note_added', 'assignment_changed')),
  from_status TEXT,
  to_status TEXT,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
