-- Track which promoter was selected on landing pages
CREATE TABLE promoter_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  landing_page_slug TEXT NOT NULL,
  promoter_name TEXT NOT NULL,
  visitor_name TEXT,
  visitor_email TEXT,
  prize_won TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_promoter_clicks_slug ON promoter_clicks(landing_page_slug);
CREATE INDEX idx_promoter_clicks_promoter ON promoter_clicks(promoter_name);

-- Add promoters list to landing pages
ALTER TABLE landing_pages ADD COLUMN promoters TEXT;
