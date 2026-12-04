-- =====================================================
-- HotelSphere Database
-- Part 1
-- =====================================================

DROP DATABASE IF EXISTS hotelsphere;

CREATE DATABASE hotelsphere;

USE hotelsphere;

-- =====================================================
-- USERS
-- =====================================================

CREATE TABLE users (

    id INT AUTO_INCREMENT PRIMARY KEY,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    username VARCHAR(100) UNIQUE NOT NULL,

    email VARCHAR(150) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    role ENUM(
        'Administrator',
        'Manager',
        'Receptionist',
        'Housekeeping'
    ) NOT NULL DEFAULT 'Receptionist',

    phone VARCHAR(30),

    active BOOLEAN DEFAULT TRUE,

    last_login DATETIME,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- =====================================================
-- STAFF
-- =====================================================

CREATE TABLE staff (

    id INT AUTO_INCREMENT PRIMARY KEY,

    staff_number VARCHAR(30) UNIQUE NOT NULL,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    email VARCHAR(150),

    phone VARCHAR(30),

    department VARCHAR(100),

    position VARCHAR(100),

    salary DECIMAL(10,2),

    hire_date DATE,

    status ENUM(
        'Active',
        'Leave',
        'Suspended'
    ) DEFAULT 'Active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- =====================================================
-- ROOMS
-- =====================================================

CREATE TABLE rooms (

    id INT AUTO_INCREMENT PRIMARY KEY,

    room_number VARCHAR(10) UNIQUE NOT NULL,

    floor INT NOT NULL,

    room_type ENUM(
        'Standard',
        'Deluxe',
        'Executive',
        'Presidential Suite'
    ) NOT NULL,

    price DECIMAL(10,2) NOT NULL,

    capacity INT DEFAULT 2,

    beds INT DEFAULT 1,

    status ENUM(
        'Available',
        'Occupied',
        'Reserved',
        'Cleaning',
        'Maintenance'
    ) DEFAULT 'Available',

    description TEXT,

    has_wifi BOOLEAN DEFAULT TRUE,

    has_tv BOOLEAN DEFAULT TRUE,

    has_aircon BOOLEAN DEFAULT TRUE,

    has_safe BOOLEAN DEFAULT TRUE,

    has_minibar BOOLEAN DEFAULT FALSE,

    digital_key_enabled BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- =====================================================
-- DEFAULT ADMIN USER
-- Password must be replaced later with a bcrypt hash.
-- =====================================================

INSERT INTO users (

first_name,
last_name,
username,
email,
password,
role

)

VALUES

(

'Luyanda',

'Naso',

'admin',

'admin@hotelsphere.com',

'ChangeMe123',

'Administrator'

);

-- =====================================================
-- SAMPLE ROOMS
-- =====================================================

INSERT INTO rooms
(
room_number,
floor,
room_type,
price,
capacity,
beds,
status
)

VALUES

('101',1,'Standard',950,2,1,'Available'),
('102',1,'Standard',950,2,1,'Available'),
('103',1,'Standard',950,2,1,'Cleaning'),
('201',2,'Deluxe',1350,2,1,'Available'),
('202',2,'Deluxe',1350,2,1,'Occupied'),
('203',2,'Deluxe',1350,2,1,'Reserved'),
('301',3,'Executive',2100,3,2,'Available'),
('302',3,'Executive',2100,3,2,'Occupied'),
('401',4,'Presidential Suite',5500,4,2,'Available');

-- =====================================================
-- END OF PART 1
-- =====================================================
-- =====================================================
-- GUESTS
-- =====================================================

CREATE TABLE guests (

    id INT AUTO_INCREMENT PRIMARY KEY,

    guest_number VARCHAR(30) UNIQUE NOT NULL,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    email VARCHAR(150) UNIQUE,

    phone VARCHAR(30),

    country VARCHAR(100),

    id_number VARCHAR(50),

    vip BOOLEAN DEFAULT FALSE,

    loyalty_points INT DEFAULT 0,

    total_stays INT DEFAULT 0,

    total_spent DECIMAL(12,2) DEFAULT 0,

    status ENUM(
        'Checked In',
        'Checked Out',
        'Reserved'
    ) DEFAULT 'Reserved',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- =====================================================
-- RESERVATIONS
-- =====================================================

CREATE TABLE reservations (

    id INT AUTO_INCREMENT PRIMARY KEY,

    reservation_number VARCHAR(30) UNIQUE NOT NULL,

    guest_id INT NOT NULL,

    room_id INT NOT NULL,

    adults INT DEFAULT 2,

    children INT DEFAULT 0,

    check_in DATE NOT NULL,

    check_out DATE NOT NULL,

    nights INT NOT NULL,

    room_price DECIMAL(10,2),

    total_amount DECIMAL(12,2),

    payment_status ENUM(
        'Pending',
        'Paid',
        'Refunded'
    ) DEFAULT 'Pending',

    reservation_status ENUM(
        'Confirmed',
        'Checked In',
        'Checked Out',
        'Cancelled'
    ) DEFAULT 'Confirmed',

    special_requests TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_reservation_guest
        FOREIGN KEY (guest_id)
        REFERENCES guests(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_reservation_room
        FOREIGN KEY (room_id)
        REFERENCES rooms(id)

);

-- =====================================================
-- PAYMENTS
-- =====================================================

CREATE TABLE payments (

    id INT AUTO_INCREMENT PRIMARY KEY,

    payment_reference VARCHAR(40) UNIQUE NOT NULL,

    reservation_id INT NOT NULL,

    amount DECIMAL(12,2) NOT NULL,

    payment_method ENUM(

        'Cash',
        'Card',
        'Bank Transfer',
        'EFT',
        'Mobile Payment'

    ) NOT NULL,

    payment_status ENUM(

        'Pending',
        'Completed',
        'Failed',
        'Refunded'

    ) DEFAULT 'Pending',

    transaction_reference VARCHAR(100),

    paid_at DATETIME,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_payment_reservation

        FOREIGN KEY(reservation_id)

        REFERENCES reservations(id)

        ON DELETE CASCADE

);

-- =====================================================
-- INVOICES
-- =====================================================

CREATE TABLE invoices (

    id INT AUTO_INCREMENT PRIMARY KEY,

    invoice_number VARCHAR(30) UNIQUE NOT NULL,

    reservation_id INT NOT NULL,

    subtotal DECIMAL(12,2),

    tax DECIMAL(12,2),

    discount DECIMAL(12,2),

    total DECIMAL(12,2),

    issued_date DATE,

    due_date DATE,

    status ENUM(

        'Draft',

        'Issued',

        'Paid',

        'Overdue'

    ) DEFAULT 'Draft',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_invoice_reservation

        FOREIGN KEY(reservation_id)

        REFERENCES reservations(id)

        ON DELETE CASCADE

);

-- =====================================================
-- SAMPLE GUEST
-- =====================================================

INSERT INTO guests (

guest_number,
first_name,
last_name,
email,
phone,
country,
vip

)

VALUES

(

'GST-1001',

'Luyanda',

'Naso',

'luyandanazo9@gmail.com',

'0688357394',

'South Africa',

TRUE

);

-- =====================================================
-- END OF PART 2
-- =====================================================
-- =====================================================
-- DIGITAL KEYS
-- =====================================================

CREATE TABLE digital_keys (

    id INT AUTO_INCREMENT PRIMARY KEY,

    reservation_id INT NOT NULL,

    guest_id INT NOT NULL,

    room_id INT NOT NULL,

    key_token VARCHAR(255) UNIQUE NOT NULL,

    qr_code TEXT,

    status ENUM(
        'Active',
        'Disabled',
        'Expired'
    ) DEFAULT 'Active',

    issued_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    expires_at DATETIME,

    FOREIGN KEY (reservation_id)
        REFERENCES reservations(id)
        ON DELETE CASCADE,

    FOREIGN KEY (guest_id)
        REFERENCES guests(id)
        ON DELETE CASCADE,

    FOREIGN KEY (room_id)
        REFERENCES rooms(id)

);

-- =====================================================
-- HOUSEKEEPING
-- =====================================================

CREATE TABLE housekeeping (

    id INT AUTO_INCREMENT PRIMARY KEY,

    room_id INT NOT NULL,

    staff_id INT,

    cleaning_status ENUM(

        'Pending',
        'Cleaning',
        'Completed'

    ) DEFAULT 'Pending',

    notes TEXT,

    cleaned_at DATETIME,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(room_id)
        REFERENCES rooms(id),

    FOREIGN KEY(staff_id)
        REFERENCES staff(id)

);

-- =====================================================
-- MAINTENANCE
-- =====================================================

CREATE TABLE maintenance (

    id INT AUTO_INCREMENT PRIMARY KEY,

    room_id INT,

    title VARCHAR(200),

    description TEXT,

    priority ENUM(

        'Low',
        'Medium',
        'High',
        'Critical'

    ) DEFAULT 'Medium',

    status ENUM(

        'Open',
        'In Progress',
        'Completed'

    ) DEFAULT 'Open',

    assigned_to INT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    completed_at DATETIME,

    FOREIGN KEY(room_id)
        REFERENCES rooms(id),

    FOREIGN KEY(assigned_to)
        REFERENCES staff(id)

);

-- =====================================================
-- REPORTS
-- =====================================================

CREATE TABLE reports (

    id INT AUTO_INCREMENT PRIMARY KEY,

    report_name VARCHAR(200),

    report_type VARCHAR(100),

    generated_by INT,

    file_name VARCHAR(255),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(generated_by)
        REFERENCES users(id)

);

-- =====================================================
-- ACTIVITY LOGS
-- =====================================================

CREATE TABLE activity_logs (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT,

    action VARCHAR(255),

    description TEXT,

    ip_address VARCHAR(45),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
        REFERENCES users(id)

);

-- =====================================================
-- SETTINGS
-- =====================================================

CREATE TABLE settings (

    id INT AUTO_INCREMENT PRIMARY KEY,

    hotel_name VARCHAR(200),

    address TEXT,

    phone VARCHAR(30),

    email VARCHAR(150),

    currency VARCHAR(10),

    tax_rate DECIMAL(5,2),

    check_in_time TIME,

    check_out_time TIME

);

-- =====================================================
-- DEFAULT SETTINGS
-- =====================================================

INSERT INTO settings (

hotel_name,
address,
phone,
email,
currency,
tax_rate,
check_in_time,
check_out_time

)

VALUES (

'HotelSphere Hotel',

'Johannesburg, South Africa',

'+27 11 000 0000',

'info@hotelsphere.com',

'ZAR',

15.00,

'14:00:00',

'10:00:00'

);

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX idx_guest_email
ON guests(email);

CREATE INDEX idx_room_status
ON rooms(status);

CREATE INDEX idx_reservation_dates
ON reservations(check_in, check_out);

CREATE INDEX idx_payment_status
ON payments(payment_status);

CREATE INDEX idx_key_status
ON digital_keys(status);

-- =====================================================
-- DATABASE COMPLETE
-- =====================================================