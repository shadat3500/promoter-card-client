import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

// Simple hash function for passwords (in production use bcrypt)
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + "promotercard_salt_2024");
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Venue registration
app.post("/api/venues/register", async (c) => {
  const db = c.env.DB;
  const body = await c.req.json();
  const { name, username, password } = body;
  
  if (!name || !username || !password) {
    return c.json({ error: "Name, username, and password are required" }, 400);
  }
  
  // Check if username already exists
  const existing = await db.prepare("SELECT id FROM venues WHERE email = ?").bind(username.toLowerCase()).first();
  if (existing) {
    return c.json({ error: "Username already registered" }, 400);
  }
  
  const passwordHash = await hashPassword(password);
  
  const result = await db.prepare(
    `INSERT INTO venues (name, email, password_hash) VALUES (?, ?, ?)`
  ).bind(name, username.toLowerCase(), passwordHash).run();
  
  const venue = {
    id: result.meta.last_row_id,
    name,
    username: username.toLowerCase(),
  };
  
  return c.json({ success: true, venue });
});

// Venue login
app.post("/api/venues/login", async (c) => {
  const db = c.env.DB;
  const body = await c.req.json();
  const { username, password } = body;
  
  if (!username || !password) {
    return c.json({ error: "Username and password are required" }, 400);
  }
  
  const passwordHash = await hashPassword(password);
  
  const venue = await db.prepare(
    "SELECT id, name, email as username, logo_url, google_review_url FROM venues WHERE email = ? AND password_hash = ?"
  ).bind(username.toLowerCase(), passwordHash).first();
  
  if (!venue) {
    return c.json({ error: "Invalid username or password" }, 401);
  }
  
  return c.json({ success: true, venue });
});

// Get venue by ID
app.get("/api/venues/:id", async (c) => {
  const db = c.env.DB;
  const id = c.req.param("id");
  
  const venue = await db.prepare(
    "SELECT id, name, email, logo_url, google_review_url FROM venues WHERE id = ?"
  ).bind(id).first();
  
  if (!venue) {
    return c.json({ error: "Venue not found" }, 404);
  }
  
  return c.json(venue);
});

// Update venue
app.put("/api/venues/:id", async (c) => {
  const db = c.env.DB;
  const id = c.req.param("id");
  const body = await c.req.json();
  const { name, logo_url, google_review_url } = body;
  
  await db.prepare(
    `UPDATE venues SET name = ?, logo_url = ?, google_review_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`
  ).bind(name, logo_url || null, google_review_url || null, id).run();
  
  return c.json({ success: true });
});

// Get promoters for a venue
app.get("/api/venues/:id/promoters", async (c) => {
  const db = c.env.DB;
  const venueId = c.req.param("id");
  
  const { results } = await db.prepare(
    "SELECT * FROM venue_promoters WHERE venue_id = ? ORDER BY name"
  ).bind(venueId).all();
  
  return c.json(results);
});

// Add promoter to venue
app.post("/api/venues/:id/promoters", async (c) => {
  const db = c.env.DB;
  const venueId = c.req.param("id");
  const body = await c.req.json();
  const { name, nickname } = body;
  
  if (!name) {
    return c.json({ error: "Promoter name is required" }, 400);
  }
  
  const result = await db.prepare(
    `INSERT INTO venue_promoters (venue_id, name, nickname) VALUES (?, ?, ?)`
  ).bind(venueId, name, nickname || null).run();
  
  return c.json({ 
    success: true, 
    promoter: { 
      id: result.meta.last_row_id, 
      venue_id: parseInt(venueId), 
      name, 
      nickname,
      is_active: 1 
    } 
  });
});

// Update promoter
app.put("/api/venues/:venueId/promoters/:id", async (c) => {
  const db = c.env.DB;
  const id = c.req.param("id");
  const body = await c.req.json();
  const { name, nickname, is_active } = body;
  
  await db.prepare(
    `UPDATE venue_promoters SET name = ?, nickname = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`
  ).bind(name, nickname || null, is_active !== undefined ? is_active : 1, id).run();
  
  return c.json({ success: true });
});

// Delete promoter
app.delete("/api/venues/:venueId/promoters/:id", async (c) => {
  const db = c.env.DB;
  const id = c.req.param("id");
  
  await db.prepare("DELETE FROM venue_promoters WHERE id = ?").bind(id).run();
  
  return c.json({ success: true });
});

// Image upload endpoint
app.post("/api/upload", async (c) => {
  const formData = await c.req.formData();
  const file = formData.get("file") as File | null;
  
  if (!file) {
    return c.json({ error: "No file provided" }, 400);
  }
  
  // Generate unique filename
  const ext = file.name.split(".").pop() || "png";
  const filename = `pages/${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
  
  // Upload to R2
  await c.env.R2_BUCKET.put(filename, file.stream(), {
    httpMetadata: {
      contentType: file.type,
    },
  });
  
  // Return the URL to access the file
  const url = `/api/files/${filename}`;
  return c.json({ url, filename });
});

// Serve uploaded files
app.get("/api/files/*", async (c) => {
  const path = c.req.path.replace("/api/files/", "");
  const object = await c.env.R2_BUCKET.get(path);
  
  if (!object) {
    return c.json({ error: "File not found" }, 404);
  }
  
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("cache-control", "public, max-age=31536000");
  
  return c.body(object.body, { headers });
});

// Get all promoters
app.get("/api/promoters", async (c) => {
  const db = c.env.DB;
  const { results } = await db.prepare(
    "SELECT * FROM promoters WHERE is_active = 1 ORDER BY taps DESC"
  ).all();
  
  // Parse badges from JSON string
  const promoters = results.map((p: any) => ({
    ...p,
    badges: p.badges ? JSON.parse(p.badges) : [],
  }));
  
  return c.json(promoters);
});

// Get promoters by venue
app.get("/api/promoters/venue/:venue", async (c) => {
  const venue = c.req.param("venue");
  const db = c.env.DB;
  const { results } = await db.prepare(
    "SELECT * FROM promoters WHERE venue = ? AND is_active = 1 ORDER BY taps DESC"
  ).bind(venue).all();
  
  const promoters = results.map((p: any) => ({
    ...p,
    badges: p.badges ? JSON.parse(p.badges) : [],
  }));
  
  return c.json(promoters);
});

// Get single promoter
app.get("/api/promoters/:id", async (c) => {
  const id = c.req.param("id");
  const db = c.env.DB;
  const promoter = await db.prepare(
    "SELECT * FROM promoters WHERE id = ?"
  ).bind(id).first();
  
  if (!promoter) {
    return c.json({ error: "Promoter not found" }, 404);
  }
  
  return c.json({
    ...promoter,
    badges: (promoter as any).badges ? JSON.parse((promoter as any).badges) : [],
  });
});

// Create promoter
app.post("/api/promoters", async (c) => {
  const db = c.env.DB;
  const body = await c.req.json();
  
  const {
    username,
    name,
    avatar,
    venue,
    taps = 0,
    signups = 0,
    conversion_rate = 0,
    reviews = 0,
    social_clicks = 0,
    redemptions = 0,
    badges = [],
    trend = "+0%",
  } = body;
  
  const result = await db.prepare(
    `INSERT INTO promoters (username, name, avatar, venue, taps, signups, conversion_rate, reviews, social_clicks, redemptions, badges, trend)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    username || null,
    name,
    avatar || name.charAt(0).toUpperCase(),
    venue || null,
    taps,
    signups,
    conversion_rate,
    reviews,
    social_clicks,
    redemptions,
    JSON.stringify(badges),
    trend
  ).run();
  
  return c.json({ id: result.meta.last_row_id, success: true });
});

// Update promoter
app.put("/api/promoters/:id", async (c) => {
  const id = c.req.param("id");
  const db = c.env.DB;
  const body = await c.req.json();
  
  const {
    name,
    avatar,
    venue,
    taps,
    signups,
    conversion_rate,
    reviews,
    social_clicks,
    redemptions,
    badges,
    trend,
  } = body;
  
  await db.prepare(
    `UPDATE promoters SET 
      name = COALESCE(?, name),
      avatar = COALESCE(?, avatar),
      venue = COALESCE(?, venue),
      taps = COALESCE(?, taps),
      signups = COALESCE(?, signups),
      conversion_rate = COALESCE(?, conversion_rate),
      reviews = COALESCE(?, reviews),
      social_clicks = COALESCE(?, social_clicks),
      redemptions = COALESCE(?, redemptions),
      badges = COALESCE(?, badges),
      trend = COALESCE(?, trend),
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?`
  ).bind(
    name || null,
    avatar || null,
    venue || null,
    taps ?? null,
    signups ?? null,
    conversion_rate ?? null,
    reviews ?? null,
    social_clicks ?? null,
    redemptions ?? null,
    badges ? JSON.stringify(badges) : null,
    trend || null,
    id
  ).run();
  
  return c.json({ success: true });
});

// Delete promoter (soft delete)
app.delete("/api/promoters/:id", async (c) => {
  const id = c.req.param("id");
  const db = c.env.DB;
  
  await db.prepare(
    "UPDATE promoters SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
  ).bind(id).run();
  
  return c.json({ success: true });
});

// Landing Pages API

// Get all landing pages
app.get("/api/pages", async (c) => {
  const db = c.env.DB;
  const { results } = await db.prepare(
    "SELECT * FROM landing_pages ORDER BY updated_at DESC"
  ).all();
  
  const pages = results.map((p: any) => ({
    ...p,
    blocks: p.blocks ? JSON.parse(p.blocks) : [],
  }));
  
  return c.json(pages);
});

// Get published page by slug
app.get("/api/pages/:slug", async (c) => {
  const slug = c.req.param("slug");
  const db = c.env.DB;
  
  const page = await db.prepare(
    "SELECT * FROM landing_pages WHERE slug = ? AND is_published = 1"
  ).bind(slug).first();
  
  if (!page) {
    return c.json({ error: "Page not found" }, 404);
  }
  
  return c.json({
    ...page,
    blocks: (page as any).blocks ? JSON.parse((page as any).blocks) : [],
    promoters: (page as any).promoters ? JSON.parse((page as any).promoters) : [],
  });
});

// Publish/save landing page
app.post("/api/pages", async (c) => {
  const db = c.env.DB;
  const body = await c.req.json();
  
  const { slug, title, blocks, promoters } = body;
  
  if (!slug) {
    return c.json({ error: "Slug is required" }, 400);
  }
  
  // Check if page exists
  const existing = await db.prepare(
    "SELECT id FROM landing_pages WHERE slug = ?"
  ).bind(slug).first();
  
  if (existing) {
    // Update existing page
    await db.prepare(
      `UPDATE landing_pages SET 
        title = ?,
        blocks = ?,
        promoters = ?,
        is_published = 1,
        updated_at = CURRENT_TIMESTAMP
      WHERE slug = ?`
    ).bind(
      title || slug,
      JSON.stringify(blocks),
      JSON.stringify(promoters || []),
      slug
    ).run();
    
    return c.json({ success: true, slug, updated: true });
  } else {
    // Create new page
    const result = await db.prepare(
      `INSERT INTO landing_pages (slug, title, blocks, promoters, is_published)
       VALUES (?, ?, ?, ?, 1)`
    ).bind(
      slug,
      title || slug,
      JSON.stringify(blocks),
      JSON.stringify(promoters || [])
    ).run();
    
    return c.json({ success: true, slug, id: result.meta.last_row_id });
  }
});

// Delete landing page
app.delete("/api/pages/:slug", async (c) => {
  const slug = c.req.param("slug");
  const db = c.env.DB;
  
  await db.prepare(
    "DELETE FROM landing_pages WHERE slug = ?"
  ).bind(slug).run();
  
  return c.json({ success: true });
});

// Track promoter click/selection on landing page
app.post("/api/promoter-clicks", async (c) => {
  const db = c.env.DB;
  const body = await c.req.json();
  
  const { landing_page_slug, promoter_name, visitor_name, visitor_email, prize_won } = body;
  
  if (!landing_page_slug || !promoter_name) {
    return c.json({ error: "Missing required fields" }, 400);
  }
  
  const result = await db.prepare(
    `INSERT INTO promoter_clicks (landing_page_slug, promoter_name, visitor_name, visitor_email, prize_won)
     VALUES (?, ?, ?, ?, ?)`
  ).bind(
    landing_page_slug,
    promoter_name,
    visitor_name || null,
    visitor_email || null,
    prize_won || null
  ).run();
  
  return c.json({ success: true, id: result.meta.last_row_id });
});

// Get promoter click stats for a page
app.get("/api/promoter-clicks/:slug", async (c) => {
  const slug = c.req.param("slug");
  const db = c.env.DB;
  
  const { results } = await db.prepare(
    `SELECT promoter_name, COUNT(*) as clicks, COUNT(visitor_email) as signups
     FROM promoter_clicks 
     WHERE landing_page_slug = ?
     GROUP BY promoter_name
     ORDER BY clicks DESC`
  ).bind(slug).all();
  
  return c.json(results);
});

// Get all promoter click stats (for leaderboard)
app.get("/api/promoter-clicks", async (c) => {
  const db = c.env.DB;
  
  const { results } = await db.prepare(
    `SELECT promoter_name, COUNT(*) as clicks, COUNT(visitor_email) as signups
     FROM promoter_clicks 
     GROUP BY promoter_name
     ORDER BY clicks DESC`
  ).all();
  
  return c.json(results);
});

export default app;
