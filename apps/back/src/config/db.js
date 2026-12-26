import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
    throw new Error('Falta DATABASE_URL antes de crear el Pool');
}

const connectionString = process.env.DATABASE_URL;
const connectionUrl = new URL(connectionString);
const sslMode = connectionUrl.searchParams.get('sslmode');
const isNeonHost = connectionUrl.hostname.endsWith('.neon.tech');
const ssl = sslMode === 'disable'
    ? false
    : (sslMode || isNeonHost ? { rejectUnauthorized: true } : false);

const pool = new Pool({
    connectionString,
    ssl,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
});

pool.on('error', (err) => {
    console.error('Error inesperado en cliente inactivo de PostgreSQL:', err);
});

export default pool;