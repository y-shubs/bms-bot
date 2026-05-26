-- WES Backend: Initial schema migration
-- Run with: psql -U <user> -d wes_db -f 001_create_tables.sql

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email         VARCHAR(255) NOT NULL UNIQUE,
  name          VARCHAR(255) NOT NULL,
  avatar        TEXT,
  provider      VARCHAR(20) NOT NULL CHECK (provider IN ('google', 'linkedin')),
  provider_id   VARCHAR(255) NOT NULL,
  role          VARCHAR(20) NOT NULL DEFAULT 'attendee' CHECK (role IN ('attendee', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON users (email);
CREATE INDEX ON users (provider, provider_id);

CREATE TABLE IF NOT EXISTS speakers (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          VARCHAR(255) NOT NULL,
  title         VARCHAR(255) NOT NULL,
  company       VARCHAR(255) NOT NULL,
  bio           TEXT,
  photo_url     TEXT,
  linkedin_url  TEXT,
  twitter_url   TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible    BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title         VARCHAR(255) NOT NULL,
  description   TEXT,
  speaker_id    UUID REFERENCES speakers(id) ON DELETE SET NULL,
  start_time    TIMESTAMPTZ NOT NULL,
  end_time      TIMESTAMPTZ NOT NULL,
  venue         VARCHAR(255),
  session_type  VARCHAR(20) NOT NULL DEFAULT 'keynote'
                  CHECK (session_type IN ('keynote', 'panel', 'workshop', 'networking', 'break')),
  is_visible    BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON sessions (start_time);

CREATE TABLE IF NOT EXISTS registrations (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id               UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ticket_type           VARCHAR(20) NOT NULL CHECK (ticket_type IN ('general', 'vip', 'virtual')),
  status                VARCHAR(20) NOT NULL DEFAULT 'pending'
                          CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  confirmation_code     VARCHAR(20) UNIQUE,
  attendee_name         VARCHAR(255) NOT NULL,
  attendee_email        VARCHAR(255) NOT NULL,
  attendee_phone        VARCHAR(50),
  company               VARCHAR(255),
  job_title             VARCHAR(255),
  dietary_requirements  TEXT,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON registrations (user_id);
CREATE INDEX ON registrations (confirmation_code);
CREATE INDEX ON registrations (status);

CREATE TABLE IF NOT EXISTS payments (
  id                          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  registration_id             UUID NOT NULL REFERENCES registrations(id) ON DELETE CASCADE,
  user_id                     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stripe_payment_intent_id    VARCHAR(255) UNIQUE,
  amount                      INTEGER NOT NULL,
  currency                    CHAR(3) NOT NULL DEFAULT 'usd',
  status                      VARCHAR(20) NOT NULL DEFAULT 'pending'
                                CHECK (status IN ('pending', 'succeeded', 'failed', 'refunded')),
  receipt_url                 TEXT,
  created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON payments (stripe_payment_intent_id);
CREATE INDEX ON payments (registration_id);
