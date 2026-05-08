-- seed.sql

-- Insert users
INSERT INTO users (email, password_hash, role) VALUES
('admin@example.com', 'hashed_password_admin', 'admin'),
('user1@example.com', 'hashed_password_1', 'user'),
('user2@example.com', 'hashed_password_2', 'user'),
('user3@example.com', 'hashed_password_3', 'user');

-- Insert habits
INSERT INTO habits (user_id, name, type) VALUES
((SELECT id FROM users WHERE email = 'user1@example.com'), 'Morning Run', 'build'),
((SELECT id FROM users WHERE email = 'user1@example.com'), 'No Sugar', 'break'),
((SELECT id FROM users WHERE email = 'user2@example.com'), 'Read a Book', 'build');

-- Insert check-ins
INSERT INTO check_ins (habit_id, check_in_date) VALUES
((SELECT id FROM habits WHERE name = 'Morning Run'), '2026-05-01'),
((SELECT id FROM habits WHERE name = 'Morning Run'), '2026-05-02'),
((SELECT id FROM habits WHERE name = 'No Sugar'), '2026-05-01');

-- Insert streaks
INSERT INTO streaks (habit_id, current_streak, longest_streak, last_check_in) VALUES
((SELECT id FROM habits WHERE name = 'Morning Run'), 2, 2, '2026-05-02'),
((SELECT id FROM habits WHERE name = 'No Sugar'), 1, 1, '2026-05-01');

-- Insert accountability partners
INSERT INTO accountability_partners (user_id, partner_id) VALUES
((SELECT id FROM users WHERE email = 'user1@example.com'), (SELECT id FROM users WHERE email = 'user2@example.com')),
((SELECT id FROM users WHERE email = 'user2@example.com'), (SELECT id FROM users WHERE email = 'user3@example.com'));