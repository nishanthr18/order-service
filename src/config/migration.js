import fs from "node:fs/promises";
import path from "node:path";

import { pool } from "./db.js";

//path of migration scripts directory
const MIGRATION_DIR = path.join(process.cwd(), "migration");

//create migration table on DB
const CREATE_MIGRATION_TABLE = `
CREATE TABLE IF NOT EXISTS migrations(
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    executed_at TIMESTAMP NOT NULL DEFAULT NOW()
);
`

const GET_EXECUTED_TABLES = `
    SELECT id, name FROM migrations ORDER BY name
`

async function getExecutedMigrations() {
    const result = await pool.query(GET_EXECUTED_TABLES);

    return result.rows.map(row => row.name);
}

//run the migration now
async function migrate() {
    await pool.query(CREATE_MIGRATION_TABLE);
    const executed = new Set(await getExecutedMigrations());
    const files = (await fs.readdir(MIGRATION_DIR)).sort();

    for (const file of files) {
        if (!file.endsWith(".sql") || executed.has(file)) continue;

        console.log(`Running ${file}`);
        const sql = await fs.readFile(path.join(MIGRATION_DIR, file), "utf-8");

        const client = await pool.connect();
        try {
            await client.query("BEGIN");
            await client.query(sql);
            await client.query("INSERT INTO migrations(name) VALUES($1)", [file]);
            await client.query("COMMIT");
            console.log(`${file} completed`);
        } catch (err) {
            await client.query("ROLLBACK");
            throw err;
        } finally {
            client.release();
        }
    }
    console.log("All migrations are up to date.");
}

migrate()
    .catch(e => {
        console.error(e);
        process.exit(1)
    })
    .finally(() => pool.end());