import { DatabaseSync } from 'node:sqlite';

export function openDatabase(path: string): DatabaseSync {
  const db = new DatabaseSync(path);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');
  if (path !== ':memory:') db.exec('PRAGMA journal_mode = WAL;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      position INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price_cents INTEGER NOT NULL,
      old_price_cents INTEGER,
      rating REAL NOT NULL,
      review_count INTEGER NOT NULL,
      images TEXT NOT NULL,
      colors TEXT NOT NULL,
      sizes TEXT NOT NULL,
      type TEXT NOT NULL,
      style TEXT NOT NULL,
      is_new INTEGER NOT NULL,
      is_top_selling INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      position INTEGER NOT NULL,
      product_id TEXT NOT NULL REFERENCES products(id),
      author TEXT NOT NULL,
      verified INTEGER NOT NULL,
      rating REAL NOT NULL,
      text TEXT NOT NULL,
      date TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      promo_code TEXT NOT NULL UNIQUE,
      promo_used INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS orders (
      number TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      user_id TEXT REFERENCES users(id),
      guest_hash TEXT,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      country TEXT NOT NULL,
      city TEXT NOT NULL,
      street TEXT NOT NULL,
      postal_code TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      subtotal_cents INTEGER NOT NULL,
      discount_cents INTEGER NOT NULL,
      delivery_cents INTEGER NOT NULL,
      total_cents INTEGER NOT NULL,
      discount_percent INTEGER NOT NULL,
      promo_code TEXT,
      status TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS order_lines (
      order_number TEXT NOT NULL REFERENCES orders(number) ON DELETE CASCADE,
      position INTEGER NOT NULL,
      product_id TEXT NOT NULL,
      name TEXT NOT NULL,
      color TEXT NOT NULL,
      size TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      price_cents INTEGER NOT NULL,
      PRIMARY KEY (order_number, position)
    ) STRICT;
    CREATE INDEX IF NOT EXISTS reviews_product ON reviews(product_id);
    CREATE INDEX IF NOT EXISTS orders_user ON orders(user_id);
  `);
  return db;
}
