ALTER TABLE landing_pages DROP COLUMN promoters;
DROP INDEX idx_promoter_clicks_promoter;
DROP INDEX idx_promoter_clicks_slug;
DROP TABLE promoter_clicks;