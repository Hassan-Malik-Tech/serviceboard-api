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
VALUES ('seed-admin', '$2b$12$0O1d7iOBlS0Q4SxIgG3QrOrxv2qlxK4j8QxSNaben7nuPhYu95Lj2', 'Seed', 'Admin', 'seed-admin@test.com', 'admin', true),
       ('seed-dispatch', '$2b$12$0O1d7iOBlS0Q4SxIgG3QrOrxv2qlxK4j8QxSNaben7nuPhYu95Lj2', 'Seed', 'Dispatch', 'seed-dispatch@test.com', 'dispatcher', true),
       ('seed-tech', '$2b$12$0O1d7iOBlS0Q4SxIgG3QrOrxv2qlxK4j8QxSNaben7nuPhYu95Lj2', 'Seed', 'Tech', 'seed-tech@test.com', 'technician', true);

INSERT INTO work_orders (site_id, title, description, status, priority, opened_by, assigned_to, due_at)
VALUES (1, 'Seed HVAC inspection', 'Inspect rooftop unit before summer load.', 'open', 'normal', 'seed-admin', 'seed-tech', '2026-05-10 09:00:00'),
       (2, 'Seed dock sensor issue', 'Dock sensor intermittently fails to register open state.', 'scheduled', 'high', 'seed-dispatch', 'seed-tech', '2026-05-03 07:30:00'),
       (3, 'Seed light fixture replacement', 'Replace failing fixture in exam room corridor.', 'completed', 'low', 'seed-admin', 'seed-tech', '2026-04-12 10:00:00');
