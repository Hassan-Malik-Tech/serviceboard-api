CREATE TABLE IF NOT EXISTS work_order_events (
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
