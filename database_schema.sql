-- Skema Database TaniKarbon (Supabase / PostgreSQL)

-- 1. Tabel users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('pengunjung', 'petani', 'perusahaan', 'admin')),
    status VARCHAR(50) NOT NULL DEFAULT 'menunggu_verifikasi' CHECK (status IN ('menunggu_verifikasi', 'aktif', 'ditolak', 'suspended')),
    username VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255),
    first_login BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabel farmers
CREATE TABLE farmers (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    nik VARCHAR(20) UNIQUE NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(20) NOT NULL,
    ktp_url VARCHAR(255),
    land_document_url VARCHAR(255)
);

-- 3. Tabel companies
CREATE TABLE companies (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    sector VARCHAR(100) NOT NULL,
    npwp VARCHAR(50) UNIQUE NOT NULL,
    legal_document_url VARCHAR(255),
    baseline_emission DECIMAL(10,2) NOT NULL,
    sustainability_goal TEXT
);

-- 4. Tabel lands
CREATE TABLE lands (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    farmer_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    location TEXT NOT NULL,
    gps_lat DECIMAL(10,8),
    gps_lng DECIMAL(11,8),
    area DECIMAL(10,2) NOT NULL,
    commodity VARCHAR(100),
    method VARCHAR(100),
    carbon_estimation DECIMAL(10,2), -- dalam tCO2e
    price_per_tco2e DECIMAL(15,2),
    sustainability_score INT DEFAULT 0,
    verification_status VARCHAR(50) DEFAULT 'menunggu' CHECK (verification_status IN ('menunggu', 'terverifikasi', 'ditolak')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Tabel transactions
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID REFERENCES users(id) ON DELETE RESTRICT,
    land_id UUID REFERENCES lands(id) ON DELETE RESTRICT,
    amount DECIMAL(15,2) NOT NULL,
    carbon_volume DECIMAL(10,2) NOT NULL, -- dalam tCO2e
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'selesai', 'batal')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Tabel certificates
CREATE TABLE certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID REFERENCES users(id) ON DELETE RESTRICT,
    land_id UUID REFERENCES lands(id) ON DELETE RESTRICT,
    transaction_id UUID REFERENCES transactions(id) ON DELETE RESTRICT,
    serial_number VARCHAR(100) UNIQUE NOT NULL,
    volume DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'aktif' CHECK (status IN ('aktif', 'digunakan', 'kadaluarsa')),
    issued_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Tabel verification_logs
CREATE TABLE verification_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_id UUID REFERENCES users(id) ON DELETE RESTRICT,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    note TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Tabel audit_logs
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(255) NOT NULL,
    target TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
