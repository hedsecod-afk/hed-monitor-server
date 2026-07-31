import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema.js';

// Disable prefetch for serverless/pooled environments like Supabase
const client = postgres(process.env.DATABASE_URL, { prepare: false });

export const db = drizzle(client, { schema });