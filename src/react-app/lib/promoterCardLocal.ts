/**
 * Browser-only persistence for PromoterCard (no backend).
 * Uses localStorage for accounts/pages/clicks; sessionStorage for current session (via useAuth).
 */

export interface LocalVenueAccount {
  id: number;
  name: string;
  username: string;
  password: string;
}

export interface BlockConfig {
  id: string;
  type: string;
  label: string;
  enabled: boolean;
  expanded?: boolean;
  content: Record<string, string>;
}

export interface LocalPageData {
  slug: string;
  title: string;
  blocks: BlockConfig[];
  promoters: string[];
}

export interface VenuePromoterRow {
  id: number;
  name: string;
  nickname: string | null;
  is_active: number;
  created_at: string;
}

export interface PromoterClickEvent {
  id: number;
  landing_page_slug: string;
  promoter_name: string;
  visitor_name?: string;
  visitor_email?: string;
  prize_won?: string;
  created_at: string;
}

export interface LeaderboardStat {
  promoter_name: string;
  total_clicks: number;
  unique_visitors: number;
}

const KEYS = {
  accounts: "promotercard_local_accounts",
  pages: "promotercard_local_pages",
  promoters: (venueId: number) => `promotercard_local_promoters_${venueId}`,
  clicks: "promotercard_local_clicks",
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function seedAccountsIfEmpty(): void {
  const raw = localStorage.getItem(KEYS.accounts);
  if (raw) return;
  const seed: LocalVenueAccount[] = [
    { id: 1, name: "O Beach Club Venue", username: "obeach", password: "password" },
  ];
  localStorage.setItem(KEYS.accounts, JSON.stringify(seed));
}

export function listAccounts(): LocalVenueAccount[] {
  if (typeof window === "undefined") return [];
  seedAccountsIfEmpty();
  return safeParse<LocalVenueAccount[]>(localStorage.getItem(KEYS.accounts), []);
}

export function saveAccounts(accounts: LocalVenueAccount[]): void {
  localStorage.setItem(KEYS.accounts, JSON.stringify(accounts));
}

export function findAccountByUsername(username: string): LocalVenueAccount | undefined {
  const u = username.toLowerCase();
  return listAccounts().find((a) => a.username === u);
}

export function registerAccount(name: string, username: string, password: string): LocalVenueAccount {
  const accounts = listAccounts();
  const u = username.toLowerCase();
  if (accounts.some((a) => a.username === u)) {
    throw new Error("USERNAME_TAKEN");
  }
  const id = accounts.length ? Math.max(...accounts.map((a) => a.id)) + 1 : 1;
  const row: LocalVenueAccount = { id, name, username: u, password };
  accounts.push(row);
  saveAccounts(accounts);
  return row;
}

export function loadPagesRecord(): Record<string, LocalPageData> {
  return safeParse<Record<string, LocalPageData>>(localStorage.getItem(KEYS.pages), {});
}

export function savePublishedPage(data: LocalPageData): void {
  const all = loadPagesRecord();
  all[data.slug] = { ...data };
  localStorage.setItem(KEYS.pages, JSON.stringify(all));
}

export function loadPublishedPage(slug: string): LocalPageData | null {
  const all = loadPagesRecord();
  return all[slug] ?? null;
}

export function getVenuePromoters(venueId: number): VenuePromoterRow[] {
  return safeParse<VenuePromoterRow[]>(localStorage.getItem(KEYS.promoters(venueId)), []);
}

export function setVenuePromoters(venueId: number, rows: VenuePromoterRow[]): void {
  localStorage.setItem(KEYS.promoters(venueId), JSON.stringify(rows));
}

function readClicks(): PromoterClickEvent[] {
  return safeParse<PromoterClickEvent[]>(localStorage.getItem(KEYS.clicks), []);
}

function writeClicks(rows: PromoterClickEvent[]): void {
  localStorage.setItem(KEYS.clicks, JSON.stringify(rows));
}

export function recordPromoterClick(entry: Omit<PromoterClickEvent, "id" | "created_at">): void {
  const clicks = readClicks();
  clicks.push({
    ...entry,
    id: Date.now() + Math.floor(Math.random() * 1000),
    created_at: new Date().toISOString(),
  });
  writeClicks(clicks);
}

export function getLeaderboardStats(): LeaderboardStat[] {
  const clicks = readClicks();
  const map = new Map<string, { total_clicks: number; emails: Set<string> }>();
  for (const c of clicks) {
    const key = c.promoter_name;
    const cur = map.get(key) ?? { total_clicks: 0, emails: new Set<string>() };
    cur.total_clicks += 1;
    if (c.visitor_email?.trim()) cur.emails.add(c.visitor_email.trim().toLowerCase());
    map.set(key, cur);
  }
  return [...map.entries()]
    .map(([promoter_name, v]) => ({
      promoter_name,
      total_clicks: v.total_clicks,
      unique_visitors: v.emails.size,
    }))
    .sort((a, b) => b.total_clicks - a.total_clicks);
}
