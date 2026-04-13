CREATE TABLE promoters (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  name TEXT NOT NULL,
  avatar TEXT,
  venue TEXT,
  taps INTEGER DEFAULT 0,
  signups INTEGER DEFAULT 0,
  conversion_rate REAL DEFAULT 0,
  reviews INTEGER DEFAULT 0,
  social_clicks INTEGER DEFAULT 0,
  redemptions INTEGER DEFAULT 0,
  badges TEXT,
  trend TEXT,
  is_active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);