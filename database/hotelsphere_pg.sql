-- =====================================================
-- HotelSphere PostgreSQL Database
-- Part 1
-- =====================================================

-- Run this section while connected to the default
-- PostgreSQL database (usually "postgres").

DROP DATABASE IF EXISTS hotelsphere;

CREATE DATABASE hotelsphere;


-- =====================================================
-- IMPORTANT:
-- After creating the database, connect to "hotelsphere"
-- before running the rest of this file.
-- =====================================================


-- =====================================================
-- USERS
-- =====================================================

CREATE TABLE users (

    id SERIAL PRIMARY KEY,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    username VARCHAR(100) UNIQUE NOT NULL,

    email VARCHAR(150) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    role VARCHAR(30) NOT NULL DEFAULT 'Receptionist',

    phone VARCHAR(30),

    active BOOLEAN DEFAULT TRUE,

    last_login TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT users_role_check
        CHECK (
            role IN (
                'Administrator',
                'Manager',
                'Receptionist',
                'Housekeeping'
            )
        )
);


-- =====================================================
-- STAFF
-- =====================================================

CREATE TABLE staff (

    id SERIAL PRIMARY KEY,

    staff_number VARCHAR(30) UNIQUE NOT NULL,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    email VARCHAR(150),

    phone VARCHAR(30),

    department VARCHAR(100),

    position VARCHAR(100),

    salary DECIMAL(10,2),

    hire_date DATE,

    status VARCHAR(20) DEFAULT 'Active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT staff_status_check
        CHECK (
            status IN (
                'Active',
                'Leave',
                'Suspended'
            )
        )
);


-- =====================================================
-- ROOMS
-- =====================================================

CREATE TABLE rooms (

    id SERIAL PRIMARY KEY,

    room_number VARCHAR(10) UNIQUE NOT NULL,

    floor INTEGER NOT NULL,

    room_type VARCHAR(30) NOT NULL,

    price DECIMAL(10,2) NOT NULL,

    capacity INTEGER DEFAULT 2,

    beds INTEGER DEFAULT 1,

    status VARCHAR(20) DEFAULT 'Available',

    description TEXT,

    has_wifi BOOLEAN DEFAULT TRUE,

    has_tv BOOLEAN DEFAULT TRUE,

    has_aircon BOOLEAN DEFAULT TRUE,

    has_safe BOOLEAN DEFAULT TRUE,

    has_minibar BOOLEAN DEFAULT FALSE,

    digital_key_enabled BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT rooms_type_check
        CHECK (
            room_type IN (
                'Standard',
                'Deluxe',
                'Executive',
                'Presidential Suite'
            )
        ),

    CONSTRAINT rooms_status_check
        CHECK (
            status IN (
                'Available',
                'Occupied',
                'Reserved',
                'Cleaning',
                'Maintenance'
            )
        )
);


-- =====================================================
-- DEFAULT ADMIN USER
-- =====================================================
-- IMPORTANT:
-- We will replace this password with a bcrypt hash.
-- Do NOT use plaintext passwords in the final database.
--
-- For now this creates the user record so we can
-- configure the account properly afterward.
-- =====================================================

INSERT INTO users (
    first_name,
    last_name,
    username,
    email,
    password,
    role
)

VALUES (
    'Luyanda',
    'Naso',
    'admin',
    'admin@hotelsphere.com',
    'TEMPORARY_PASSWORD',
    'Administrator'
);


-- =====================================================
-- SAMPLE ROOMS
-- =====================================================

INSERT INTO rooms (
    room_number,
    floor,
    room_type,
    price,
    capacity,
    beds,
    status
)

VALUES

('101', 1, 'Standard', 950, 2, 1, 'Available'),

('102', 1, 'Standard', 950, 2, 1, 'Available'),

('103', 1, 'Standard', 950, 2, 1, 'Cleaning'),

('201', 2, 'Deluxe', 1350, 2, 1, 'Available'),

('202', 2, 'Deluxe', 1350, 2, 1, 'Occupied'),

('203', 2, 'Deluxe', 1350, 2, 1, 'Reserved'),

('301', 3, 'Executive', 2100, 3, 2, 'Available'),

('302', 3, 'Executive', 2100, 3, 2, 'Occupied'),

('401', 4, 'Presidential Suite', 5500, 4, 2, 'Available');


-- =====================================================
-- END OF PART 1
-- =====================================================
-- =====================================================
-- HotelSphere PostgreSQL Database
-- Part 2
-- =====================================================


-- =====================================================
-- GUESTS
-- =====================================================

CREATE TABLE guests (

    id SERIAL PRIMARY KEY,

    guest_number VARCHAR(30) UNIQUE NOT NULL,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    email VARCHAR(150) UNIQUE,

    phone VARCHAR(30),

    country VARCHAR(100),

    id_number VARCHAR(50),

    vip BOOLEAN DEFAULT FALSE,

    loyalty_points INTEGER DEFAULT 0,

    total_stays INTEGER DEFAULT 0,

    total_spent DECIMAL(12,2) DEFAULT 0,

    status VARCHAR(20) DEFAULT 'Reserved',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT guests_status_check
        CHECK (
            status IN (
                'Checked In',
                'Checked Out',
                'Reserved'
            )
        )
);


-- =====================================================
-- RESERVATIONS
-- =====================================================

CREATE TABLE reservations (

    id SERIAL PRIMARY KEY,

    reservation_number VARCHAR(30) UNIQUE NOT NULL,

    guest_id INTEGER NOT NULL,

    room_id INTEGER NOT NULL,

    adults INTEGER DEFAULT 2,

    children INTEGER DEFAULT 0,

    check_in DATE NOT NULL,

    check_out DATE NOT NULL,

    nights INTEGER NOT NULL,

    room_price DECIMAL(10,2),

    total_amount DECIMAL(12,2),

    payment_status VARCHAR(20) DEFAULT 'Pending',

    reservation_status VARCHAR(20) DEFAULT 'Confirmed',

    special_requests TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_reservation_guest
        FOREIGN KEY (guest_id)
        REFERENCES guests(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_reservation_room
        FOREIGN KEY (room_id)
        REFERENCES rooms(id),

    CONSTRAINT reservations_payment_status_check
        CHECK (
            payment_status IN (
                'Pending',
                'Paid',
                'Refunded'
            )
        ),

    CONSTRAINT reservations_status_check
        CHECK (
            reservation_status IN (
                'Confirmed',
                'Checked In',
                'Checked Out',
                'Cancelled'
            )
        )
);


-- =====================================================
-- PAYMENTS
-- =====================================================

CREATE TABLE payments (

    id SERIAL PRIMARY KEY,

    payment_reference VARCHAR(40) UNIQUE NOT NULL,

    reservation_id INTEGER NOT NULL,

    amount DECIMAL(12,2) NOT NULL,

    payment_method VARCHAR(30) NOT NULL,

    payment_status VARCHAR(20) DEFAULT 'Pending',

    transaction_reference VARCHAR(100),

    paid_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_payment_reservation
        FOREIGN KEY (reservation_id)
        REFERENCES reservations(id)
        ON DELETE CASCADE,

    CONSTRAINT payments_method_check
        CHECK (
            payment_method IN (
                'Cash',
                'Card',
                'Bank Transfer',
                'EFT',
                'Mobile Payment'
            )
        ),

    CONSTRAINT payments_status_check
        CHECK (
            payment_status IN (
                'Pending',
                'Completed',
                'Failed',
                'Refunded'
            )
        )
);


-- =====================================================
-- INVOICES
-- =====================================================

CREATE TABLE invoices (

    id SERIAL PRIMARY KEY,

    invoice_number VARCHAR(30) UNIQUE NOT NULL,

    reservation_id INTEGER NOT NULL,

    subtotal DECIMAL(12,2),

    tax DECIMAL(12,2),

    discount DECIMAL(12,2),

    total DECIMAL(12,2),

    issued_date DATE,

    due_date DATE,

    status VARCHAR(20) DEFAULT 'Draft',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_invoice_reservation
        FOREIGN KEY (reservation_id)
        REFERENCES reservations(id)
        ON DELETE CASCADE,

    CONSTRAINT invoices_status_check
        CHECK (
            status IN (
                'Draft',
                'Issued',
                'Paid',
                'Overdue'
            )
        )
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

VALUES (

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