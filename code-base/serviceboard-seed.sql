INSERT INTO accounts (handle, name, industry, city, service_tier, is_active)
VALUES ('acme-facilities', 'Acme Facilities', 'manufacturing', 'Toronto', 'enterprise', true),
       ('northwind-health', 'Northwind Health', 'healthcare', 'Ottawa', 'priority', true),
       ('summit-retail', 'Summit Retail', 'retail', 'Hamilton', 'basic', false);

INSERT INTO sites (account_handle, label, city, state, timezone, is_active)
VALUES ('acme-facilities', 'Acme West Plant', 'Toronto', 'ON', 'America/Toronto', true),
       ('acme-facilities', 'Acme North Dock', 'Mississauga', 'ON', 'America/Toronto', true),
       ('northwind-health', 'Northwind Clinic', 'Ottawa', 'ON', 'America/Toronto', true),
       ('northwind-health', 'Northwind Lab', 'Kanata', 'ON', 'America/Toronto', true),
       ('summit-retail', 'Summit Kiosk', 'Hamilton', 'ON', 'America/Toronto', false);

INSERT INTO users (username, password, first_name, last_name, email, role, is_active)
VALUES ('admin1', '$2b$12$JYOH7gistv0C7rfvS7z8L.6O79z/oArJ70GmBgQrjFtK4c8gcNCA6', 'Admin', 'One', 'admin1@test.com', 'admin', true),
       ('manager1', '$2b$12$JYOH7gistv0C7rfvS7z8L.6O79z/oArJ70GmBgQrjFtK4c8gcNCA6', 'Manager', 'One', 'manager1@test.com', 'manager', true),
       ('dispatcher1', '$2b$12$JYOH7gistv0C7rfvS7z8L.6O79z/oArJ70GmBgQrjFtK4c8gcNCA6', 'Dispatch', 'One', 'dispatcher1@test.com', 'dispatcher', true),
       ('tech1', '$2b$12$JYOH7gistv0C7rfvS7z8L.6O79z/oArJ70GmBgQrjFtK4c8gcNCA6', 'Tech', 'One', 'tech1@test.com', 'technician', true),
       ('tech2', '$2b$12$JYOH7gistv0C7rfvS7z8L.6O79z/oArJ70GmBgQrjFtK4c8gcNCA6', 'Tech', 'Two', 'tech2@test.com', 'technician', true),
       ('inactive1', '$2b$12$JYOH7gistv0C7rfvS7z8L.6O79z/oArJ70GmBgQrjFtK4c8gcNCA6', 'Inactive', 'One', 'inactive1@test.com', 'technician', false);

INSERT INTO work_orders (site_id, title, description, status, priority, opened_by, assigned_to, due_at, completed_at)
VALUES (1, 'Seed HVAC inspection', 'Inspect rooftop unit before summer load.', 'open', 'normal', 'admin1', 'tech1', '2026-05-10 09:00:00', NULL),
       (2, 'Seed dock sensor issue', 'Dock sensor intermittently fails to register open state.', 'scheduled', 'high', 'dispatcher1', 'tech2', '2026-05-03 07:30:00', NULL),
       (3, 'Seed light fixture replacement', 'Replace failing fixture in exam room corridor.', 'completed', 'low', 'admin1', 'tech1', '2026-04-12 10:00:00', '2026-04-12 11:30:00');
