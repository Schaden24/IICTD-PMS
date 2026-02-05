
CREATE DATABASE IF NOT EXISTS iictd_dashboard;
USE iictd_dashboard;

CREATE TABLE engineers (
    id VARCHAR(20) PRIMARY KEY,
    first_name VARCHAR(50),
    middle_name VARCHAR(50),
    last_name VARCHAR(50),
    designation ENUM('Senior Infrastructure Engineer', 'Infrastructure Engineer') DEFAULT 'Infrastructure Engineer',
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    password VARCHAR(255) DEFAULT '12345',
    reset_required BOOLEAN DEFAULT FALSE
);

CREATE TABLE staff (
    id VARCHAR(20) PRIMARY KEY,
    first_name VARCHAR(50),
    middle_name VARCHAR(50),
    last_name VARCHAR(50),
    department VARCHAR(100),
    designation VARCHAR(100)
);

CREATE TABLE pms_records (
    jo VARCHAR(30) PRIMARY KEY,
    engineer_id VARCHAR(20),
    category VARCHAR(100),
    staff_id VARCHAR(20),
    description TEXT,
    action_taken TEXT,
    status ENUM('On Progress', 'On Hold', 'Resolved') DEFAULT 'On Progress',
    date_reported DATE,
    time_encoded TIME,
    date_resolved DATE,
    time_resolved TIME,
    complexity ENUM('Low', 'Moderate', 'High', 'Critical') DEFAULT 'Moderate',
    rating VARCHAR(10) DEFAULT '-',
    FOREIGN KEY (engineer_id) REFERENCES engineers(id),
    FOREIGN KEY (staff_id) REFERENCES staff(id)
);

CREATE TABLE divisions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    address VARCHAR(255)
);

-- Seed Initial Admin
INSERT INTO engineers (id, first_name, last_name, designation, password) 
VALUES ('2025-0001', 'Admin', 'Root', 'Senior Infrastructure Engineer', '54321');
