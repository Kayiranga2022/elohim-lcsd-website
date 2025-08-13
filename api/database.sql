-- Create database
CREATE DATABASE IF NOT EXISTS elohim_lcsd;
USE elohim_lcsd;

-- Users table for admin authentication
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'editor', 'viewer') DEFAULT 'viewer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Projects table
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    location VARCHAR(255) NOT NULL,
    donor VARCHAR(255),
    start_date DATE NOT NULL,
    end_date DATE,
    status ENUM('planning', 'active', 'completed', 'on_hold') DEFAULT 'planning',
    images JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Events table
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    event_date DATETIME NOT NULL,
    location VARCHAR(255) NOT NULL,
    image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- News table
CREATE TABLE news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    excerpt TEXT,
    image VARCHAR(500),
    author VARCHAR(100) NOT NULL,
    published_at DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Albums table for gallery organization
CREATE TABLE albums (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    cover_image VARCHAR(500),
    media_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Gallery table for media files
CREATE TABLE gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    type ENUM('image', 'video') NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    album_id INT,
    project_id INT,
    event_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE SET NULL,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE SET NULL
);

-- Resources table for downloadable files
CREATE TABLE resources (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(100) NOT NULL,
    file_size BIGINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Contact messages table
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Volunteers table
CREATE TABLE volunteers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    skills TEXT,
    availability VARCHAR(255),
    experience TEXT,
    motivation TEXT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Event RSVPs table
CREATE TABLE event_rsvps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    attendance_type ENUM('in_person', 'virtual') DEFAULT 'in_person',
    special_requirements TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

-- Donations table
CREATE TABLE donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    stripe_payment_id VARCHAR(255) UNIQUE,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    donor_name VARCHAR(255),
    donor_email VARCHAR(255),
    donor_phone VARCHAR(50),
    donation_type ENUM('one-time', 'monthly') DEFAULT 'one-time',
    project_id INT,
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL
);

-- Job applications table
CREATE TABLE job_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id VARCHAR(50) NOT NULL,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    cover_letter TEXT,
    experience TEXT,
    education TEXT,
    availability VARCHAR(100),
    resume_path VARCHAR(500),
    status ENUM('pending', 'reviewed', 'interviewed', 'hired', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Partnership inquiries table
CREATE TABLE partnerships (
    id INT AUTO_INCREMENT PRIMARY KEY,
    organization_name VARCHAR(255) NOT NULL,
    contact_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    organization_type VARCHAR(100),
    partnership_type VARCHAR(100),
    description TEXT,
    website VARCHAR(500),
    status ENUM('pending', 'contacted', 'meeting_scheduled', 'partnership_formed', 'declined') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123)
INSERT INTO users (username, email, password, role) VALUES 
('admin', 'admin@elohim-lcsd.org', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insert sample data
INSERT INTO projects (title, description, category, location, donor, start_date, end_date, status) VALUES
('Clean Water Initiative', 'Providing clean water access to rural communities through well construction and water purification systems.', 'Water & Sanitation', 'Nyagatare District', 'Water for Life Foundation', '2024-01-15', '2024-12-31', 'active'),
('Sustainable Agriculture Program', 'Training farmers in modern agricultural techniques and providing seeds and tools for improved crop yields.', 'Agriculture', 'Kayonza District', 'Agricultural Development Fund', '2024-02-01', '2024-11-30', 'active'),
('Youth Leadership Development', 'Empowering young people with leadership skills and entrepreneurship training.', 'Education', 'Kigali City', 'Youth Empowerment Trust', '2024-03-01', '2024-10-31', 'planning');

INSERT INTO events (title, description, event_date, location, image) VALUES
('Community Health Workshop', 'Educational workshop on preventive healthcare and nutrition for community members.', '2024-02-15 09:00:00', 'Kigali Community Center', 'https://example.com/health-workshop.jpg'),
('Annual Fundraising Gala', 'Join us for an evening of celebration and fundraising to support our ongoing projects.', '2024-03-20 18:00:00', 'Kigali Convention Centre', 'https://example.com/gala.jpg'),
('Farmer Training Session', 'Hands-on training session for farmers on sustainable agricultural practices.', '2024-02-25 08:00:00', 'Kayonza Agricultural Center', 'https://example.com/farmer-training.jpg');

INSERT INTO news (title, content, excerpt, author, published_at) VALUES
('New Partnership with Local Schools', 'We are excited to announce our new partnership with 15 local schools to improve educational outcomes...', 'ELOHIM-LCSD partners with local schools to enhance education quality.', 'Sarah Mukamana', '2024-01-20 10:00:00'),
('Clean Water Project Reaches 1000 Families', 'Our clean water initiative has successfully provided access to clean water for over 1000 families...', 'Major milestone achieved in our clean water initiative.', 'Jean Baptiste Nzeyimana', '2024-01-25 14:30:00'),
('Youth Entrepreneurship Program Launch', 'Today marks the official launch of our youth entrepreneurship program aimed at empowering young people...', 'New program launched to support young entrepreneurs.', 'Grace Uwimana', '2024-02-01 09:15:00');

-- Update album media counts (trigger would handle this in production)
UPDATE albums SET media_count = (
    SELECT COUNT(*) FROM gallery WHERE gallery.album_id = albums.id
);
