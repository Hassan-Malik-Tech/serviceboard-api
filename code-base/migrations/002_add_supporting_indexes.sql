CREATE INDEX IF NOT EXISTS idx_sites_account_handle
  ON sites (account_handle);

CREATE INDEX IF NOT EXISTS idx_work_orders_site_id
  ON work_orders (site_id);

CREATE INDEX IF NOT EXISTS idx_work_orders_status
  ON work_orders (status);

CREATE INDEX IF NOT EXISTS idx_work_orders_priority
  ON work_orders (priority);

CREATE INDEX IF NOT EXISTS idx_work_orders_assigned_to
  ON work_orders (assigned_to);

CREATE INDEX IF NOT EXISTS idx_work_order_notes_work_order_id
  ON work_order_notes (work_order_id);

CREATE INDEX IF NOT EXISTS idx_work_order_events_work_order_id
  ON work_order_events (work_order_id);
