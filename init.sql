-- Initialize Task Management Database
-- This file is used by Docker Compose to set up the initial database

-- Create the database (this is usually handled by the POSTGRES_DB environment variable)
-- CREATE DATABASE task_management;

-- Use the database
\c task_management;

-- Create a basic tasks table (this is usually handled by TypeORM synchronize)
-- But included here as a backup/reference
/*
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    "isDone" BOOLEAN NOT NULL DEFAULT FALSE,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create an index for performance
CREATE INDEX IF NOT EXISTS idx_tasks_isDone ON tasks("isDone");
CREATE INDEX IF NOT EXISTS idx_tasks_createdAt ON tasks("createdAt");

-- Insert some sample data for development
INSERT INTO tasks (title, "isDone") VALUES 
    ('Set up development environment', true),
    ('Implement user authentication', false),
    ('Add API documentation', false),
    ('Write comprehensive tests', false),
    ('Deploy to production', false)
ON CONFLICT DO NOTHING;
*/

-- Grant necessary permissions (if needed)
-- GRANT ALL PRIVILEGES ON DATABASE task_management TO postgres;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;

-- Display success message
SELECT 'Task Management Database initialized successfully!' as message;
