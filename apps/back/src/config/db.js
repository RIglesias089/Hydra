import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
    throw new Error('Falta DATABASE_URL antes de crear el Pool');
}

const connectionString = process.env.DATABASE_URL;
const requiresSsl =
    connectionString.includes('sslmode=') || connectionString.includes('neon.tech');

const pool = new Pool({
    connectionString,
    ssl: requiresSsl ? { rejectUnauthorized: false } : false,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
});

pool.on('error', (err) => {
    console.error('Error inesperado en cliente inactivo de PostgreSQL:', err);
});

export default pool;