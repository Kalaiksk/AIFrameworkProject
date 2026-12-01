import mysql, { type ExecuteValues, type FieldPacket, type QueryResult, type RowDataPacket } from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export async function executeQuery<T extends QueryResult = RowDataPacket[]>(
  sql: string,
  params: ExecuteValues = [],
): Promise<[T, FieldPacket[]]> {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME ?? 'openshop',
  });

  try {
    return await connection.execute<T>(sql, params);
  } finally {
    await connection.end();
  }
}
