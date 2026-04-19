\echo 'Deleting and recreating serviceboard db...'
DROP DATABASE IF EXISTS serviceboard;
CREATE DATABASE serviceboard;
\connect serviceboard

\i serviceboard-schema.sql
\i migrations/001_add_work_order_events.sql
\i migrations/002_add_supporting_indexes.sql
\i serviceboard-seed.sql

\echo 'Deleting and recreating serviceboard_test db...'
DROP DATABASE IF EXISTS serviceboard_test;
CREATE DATABASE serviceboard_test;
\connect serviceboard_test

\i serviceboard-schema.sql
\i migrations/001_add_work_order_events.sql
\i migrations/002_add_supporting_indexes.sql
