-- SQL Schema for Yendra Techno Solution Command Center

-- Clients (Owners of sites)
CREATE TABLE clients (
    client_id SERIAL PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    client_type VARCHAR(50) DEFAULT 'Private', -- Government, Private, Public
    contact_name VARCHAR(100),
    contact_email VARCHAR(100) UNIQUE,
    contact_phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Sites (Physical locations managed for clients)
CREATE TABLE sites (
    site_id SERIAL PRIMARY KEY,
    client_id INT NOT NULL REFERENCES clients(client_id) ON DELETE CASCADE,
    site_name VARCHAR(255) NOT NULL,
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Devices (Hardware installed at sites)
CREATE TABLE devices (
    device_id SERIAL PRIMARY KEY,
    site_id INT NOT NULL REFERENCES sites(site_id) ON DELETE CASCADE,
    device_name VARCHAR(100) NOT NULL,
    device_type VARCHAR(50), -- NVR, DVR, IP Camera, PTZ, Biometric, etc.
    brand VARCHAR(100), -- Hikvision, etc.
    model_number VARCHAR(100),
    ip_address VARCHAR(45),
    mac_address VARCHAR(17),
    status VARCHAR(20) DEFAULT 'Offline', -- Online, Offline, Maintenance
    last_seen TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Invoices (Billing for clients)
CREATE TABLE invoices (
    invoice_id SERIAL PRIMARY KEY,
    client_id INT NOT NULL REFERENCES clients(client_id) ON DELETE CASCADE,
    site_id INT REFERENCES sites(site_id) ON DELETE SET NULL,
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    status VARCHAR(20) DEFAULT 'Unpaid', -- Unpaid, Paid, Overdue, Cancelled
    due_date DATE,
    description TEXT,
    invoice_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Service Tickets (Support and Maintenance)
CREATE TABLE service_tickets (
    ticket_id SERIAL PRIMARY KEY,
    site_id INT NOT NULL REFERENCES sites(site_id) ON DELETE CASCADE,
    device_id INT REFERENCES devices(device_id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'Open', -- Open, In Progress, Resolved, Closed
    priority VARCHAR(20) DEFAULT 'Medium', -- Low, Medium, High, Critical
    assigned_technician VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Trigger for automatic updated_at timestamp updates
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers
CREATE TRIGGER trigger_update_clients BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trigger_update_sites BEFORE UPDATE ON sites FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trigger_update_devices BEFORE UPDATE ON devices FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trigger_update_invoices BEFORE UPDATE ON invoices FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trigger_update_service_tickets BEFORE UPDATE ON service_tickets FOR EACH ROW EXECUTE FUNCTION update_timestamp();
