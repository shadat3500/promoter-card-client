/**
 * Browser-only persistence for PromoterCard (no backend).
 * Uses localStorage for all data; sessionStorage for current sessions.
 */

// ─── Core Account ────────────────────────────────────────────────────────────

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
  venue_id?: number;
}

export interface VenuePromoterRow {
  id: number;
  name: string;
  nickname: string | null;
  is_active: number;
  created_at: string;
}

// ─── Prize Config ─────────────────────────────────────────────────────────────

export interface PrizeConfig {
  id: number;
  name: string;
  description: string;
  image_url: string | null; // base64 or URL
  probability_weight: number; // relative weight, e.g. 30 = 30%
  max_wins: number; // 0 = unlimited
  current_wins: number;
  is_active: boolean;
  sort_order: number;
}

// ─── Form Field Config ────────────────────────────────────────────────────────

export type FieldType = 'text' | 'email' | 'phone' | 'textarea' | 'dropdown' | 'radio' | 'checkbox' | 'date';

export interface FormFieldConfig {
  id: string;
  label: string;
  field_key: string;
  field_type: FieldType;
  placeholder: string;
  is_required: boolean;
  is_active: boolean;
  sort_order: number;
  options: string[]; // for dropdown / radio
}

// ─── Game Config ──────────────────────────────────────────────────────────────

export type GameType = 'dice' | 'spin_wheel';

export interface GameConfig {
  game_type: GameType;
}

// ─── Submission (lead capture) ────────────────────────────────────────────────

export interface Submission {
  id: number;
  venue_id: number;
  landing_page_slug: string;
  promoter_name: string;
  prize_name: string | null;
  prize_id: number | null;
  status: 'pending' | 'claimed';
  field_values: Record<string, string>;
  submitted_at: string;
}

// ─── Legacy (kept for backward compat) ───────────────────────────────────────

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

// ─── Defaults ─────────────────────────────────────────────────────────────────

const DEFAULT_PRIZES: PrizeConfig[] = [
  { id: 1, name: 'Free Shot', description: 'Enjoy a complimentary shot at the bar!', image_url: null, probability_weight: 30, max_wins: 0, current_wins: 0, is_active: true, sort_order: 0 },
  { id: 2, name: '50% Off Table', description: '50% off your table minimum spend', image_url: null, probability_weight: 10, max_wins: 5, current_wins: 0, is_active: true, sort_order: 1 },
  { id: 3, name: 'Free Entry', description: 'Skip the queue with free entry!', image_url: null, probability_weight: 20, max_wins: 20, current_wins: 0, is_active: true, sort_order: 2 },
  { id: 4, name: '2-for-1 Cocktails', description: 'Buy one cocktail, get one free!', image_url: null, probability_weight: 25, max_wins: 0, current_wins: 0, is_active: true, sort_order: 3 },
  { id: 5, name: 'VIP Upgrade', description: 'Upgrade to VIP for your next visit!', image_url: null, probability_weight: 5, max_wins: 3, current_wins: 0, is_active: true, sort_order: 4 },
  { id: 6, name: 'Free Bottle', description: 'Win a free bottle of champagne!', image_url: null, probability_weight: 10, max_wins: 2, current_wins: 0, is_active: true, sort_order: 5 },
];

const DEFAULT_FORM_FIELDS: FormFieldConfig[] = [
  { id: 'ff_name', label: 'Full Name', field_key: 'name', field_type: 'text', placeholder: 'Enter your name', is_required: true, is_active: true, sort_order: 0, options: [] },
  { id: 'ff_email', label: 'Email', field_key: 'email', field_type: 'email', placeholder: 'Enter your email', is_required: true, is_active: true, sort_order: 1, options: [] },
  { id: 'ff_phone', label: 'Phone', field_key: 'phone', field_type: 'phone', placeholder: 'Enter your phone number', is_required: false, is_active: false, sort_order: 2, options: [] },
];

// ─── Storage Keys ─────────────────────────────────────────────────────────────

const KEYS = {
  accounts: "promotercard_local_accounts",
  pages: "promotercard_local_pages",
  promoters: (id: number) => `promotercard_local_promoters_${id}`,
  clicks: "promotercard_local_clicks",
  prizes: (id: number) => `promotercard_local_prizes_${id}`,
  formFields: (id: number) => `promotercard_local_formfields_${id}`,
  gameConfig: (id: number) => `promotercard_local_gameconfig_${id}`,
  submissions: "promotercard_local_submissions",
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try { return JSON.parse(raw) as T; } catch { return fallback; }
}

// ─── Accounts ─────────────────────────────────────────────────────────────────

function seedAccountsIfEmpty(): void {
  if (localStorage.getItem(KEYS.accounts)) return;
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
  return listAccounts().find((a) => a.username === username.toLowerCase());
}

export function registerAccount(name: string, username: string, password: string): LocalVenueAccount {
  const accounts = listAccounts();
  const u = username.toLowerCase();
  if (accounts.some((a) => a.username === u)) throw new Error("USERNAME_TAKEN");
  const id = accounts.length ? Math.max(...accounts.map((a) => a.id)) + 1 : 1;
  const row: LocalVenueAccount = { id, name, username: u, password };
  accounts.push(row);
  saveAccounts(accounts);
  return row;
}

export function updateAccount(id: number, updates: Partial<Pick<LocalVenueAccount, 'name' | 'password'>>): void {
  const accounts = listAccounts().map(a => a.id === id ? { ...a, ...updates } : a);
  saveAccounts(accounts);
}

// ─── Pages ────────────────────────────────────────────────────────────────────

export function loadPagesRecord(): Record<string, LocalPageData> {
  return safeParse<Record<string, LocalPageData>>(localStorage.getItem(KEYS.pages), {});
}

export function savePublishedPage(data: LocalPageData): void {
  const all = loadPagesRecord();
  all[data.slug] = { ...data };
  localStorage.setItem(KEYS.pages, JSON.stringify(all));
}

export function loadPublishedPage(slug: string): LocalPageData | null {
  return loadPagesRecord()[slug] ?? null;
}

// ─── Promoters ────────────────────────────────────────────────────────────────

export function getVenuePromoters(venueId: number): VenuePromoterRow[] {
  return safeParse<VenuePromoterRow[]>(localStorage.getItem(KEYS.promoters(venueId)), []);
}

export function setVenuePromoters(venueId: number, rows: VenuePromoterRow[]): void {
  localStorage.setItem(KEYS.promoters(venueId), JSON.stringify(rows));
}

// ─── Prizes ───────────────────────────────────────────────────────────────────

export function getVenuePrizes(venueId: number): PrizeConfig[] {
  const raw = localStorage.getItem(KEYS.prizes(venueId));
  if (!raw) return DEFAULT_PRIZES.map(p => ({ ...p }));
  return safeParse<PrizeConfig[]>(raw, DEFAULT_PRIZES.map(p => ({ ...p })));
}

export function setVenuePrizes(venueId: number, prizes: PrizeConfig[]): void {
  localStorage.setItem(KEYS.prizes(venueId), JSON.stringify(prizes));
}

export function selectWeightedPrize(prizes: PrizeConfig[]): PrizeConfig | null {
  const eligible = prizes.filter(p => p.is_active && (p.max_wins === 0 || p.current_wins < p.max_wins));
  if (!eligible.length) return null;
  const totalWeight = eligible.reduce((sum, p) => sum + p.probability_weight, 0);
  if (totalWeight === 0) return eligible[Math.floor(Math.random() * eligible.length)];
  let rand = Math.random() * totalWeight;
  for (const prize of eligible) {
    rand -= prize.probability_weight;
    if (rand <= 0) return prize;
  }
  return eligible[eligible.length - 1];
}

export function incrementPrizeWin(venueId: number, prizeId: number): void {
  const prizes = getVenuePrizes(venueId);
  setVenuePrizes(venueId, prizes.map(p => p.id === prizeId ? { ...p, current_wins: p.current_wins + 1 } : p));
}

// ─── Form Fields ──────────────────────────────────────────────────────────────

export function getVenueFormFields(venueId: number): FormFieldConfig[] {
  const raw = localStorage.getItem(KEYS.formFields(venueId));
  if (!raw) return DEFAULT_FORM_FIELDS.map(f => ({ ...f }));
  return safeParse<FormFieldConfig[]>(raw, DEFAULT_FORM_FIELDS.map(f => ({ ...f })));
}

export function setVenueFormFields(venueId: number, fields: FormFieldConfig[]): void {
  localStorage.setItem(KEYS.formFields(venueId), JSON.stringify(fields));
}

// ─── Game Config ──────────────────────────────────────────────────────────────

export function getVenueGameConfig(venueId: number): GameConfig {
  return safeParse<GameConfig>(localStorage.getItem(KEYS.gameConfig(venueId)), { game_type: 'dice' });
}

export function setVenueGameConfig(venueId: number, config: GameConfig): void {
  localStorage.setItem(KEYS.gameConfig(venueId), JSON.stringify(config));
}

// ─── Submissions ──────────────────────────────────────────────────────────────

function readSubmissions(): Submission[] {
  return safeParse<Submission[]>(localStorage.getItem(KEYS.submissions), []);
}

function writeSubmissions(rows: Submission[]): void {
  localStorage.setItem(KEYS.submissions, JSON.stringify(rows));
}

export function saveSubmission(entry: Omit<Submission, 'id' | 'submitted_at'>): Submission {
  const all = readSubmissions();
  const sub: Submission = {
    ...entry,
    id: Date.now() + Math.floor(Math.random() * 1000),
    submitted_at: new Date().toISOString(),
  };
  all.push(sub);
  writeSubmissions(all);
  return sub;
}

export function getVenueSubmissions(venueId: number): Submission[] {
  return readSubmissions().filter(s => s.venue_id === venueId);
}

export function getAllSubmissions(): Submission[] {
  return readSubmissions();
}

export function updateSubmissionStatus(id: number, status: 'pending' | 'claimed'): void {
  writeSubmissions(readSubmissions().map(s => s.id === id ? { ...s, status } : s));
}

// ─── Leaderboard ──────────────────────────────────────────────────────────────

export function getLeaderboardStats(venueId?: number): LeaderboardStat[] {
  const submissions = venueId !== undefined ? getVenueSubmissions(venueId) : readSubmissions();
  const map = new Map<string, { total_clicks: number; emails: Set<string> }>();

  for (const s of submissions) {
    const cur = map.get(s.promoter_name) ?? { total_clicks: 0, emails: new Set<string>() };
    cur.total_clicks += 1;
    const email = s.field_values?.['email']?.trim();
    if (email) cur.emails.add(email.toLowerCase());
    map.set(s.promoter_name, cur);
  }

  // Also include legacy clicks when no venueId filter
  if (venueId === undefined) {
    const legacy = safeParse<PromoterClickEvent[]>(localStorage.getItem(KEYS.clicks), []);
    for (const c of legacy) {
      const cur = map.get(c.promoter_name) ?? { total_clicks: 0, emails: new Set<string>() };
      cur.total_clicks += 1;
      if (c.visitor_email?.trim()) cur.emails.add(c.visitor_email.trim().toLowerCase());
      map.set(c.promoter_name, cur);
    }
  }

  return [...map.entries()]
    .map(([promoter_name, v]) => ({ promoter_name, total_clicks: v.total_clicks, unique_visitors: v.emails.size }))
    .sort((a, b) => b.total_clicks - a.total_clicks);
}

// ─── Legacy PromoterClick (backward compat) ───────────────────────────────────

export function recordPromoterClick(entry: Omit<PromoterClickEvent, "id" | "created_at">): void {
  const clicks = safeParse<PromoterClickEvent[]>(localStorage.getItem(KEYS.clicks), []);
  clicks.push({ ...entry, id: Date.now() + Math.floor(Math.random() * 1000), created_at: new Date().toISOString() });
  localStorage.setItem(KEYS.clicks, JSON.stringify(clicks));
}

// ─── Enquiries (from public Get Started form) ────────────────────────────────

export interface Enquiry {
  id: number;
  name: string;
  business_name: string;
  phone: string;
  email: string;
  card_quantity: string;
  status: 'new' | 'contacted' | 'converted';
  notes: string;
  submitted_at: string;
  converted_venue_id?: number;
}

const ENQUIRY_KEY = 'promotercard_enquiries';

function readEnquiries(): Enquiry[] {
  return safeParse<Enquiry[]>(localStorage.getItem(ENQUIRY_KEY), []);
}

function writeEnquiries(rows: Enquiry[]): void {
  localStorage.setItem(ENQUIRY_KEY, JSON.stringify(rows));
}

export function saveEnquiry(entry: Omit<Enquiry, 'id' | 'submitted_at' | 'status' | 'notes'>): Enquiry {
  const all = readEnquiries();
  const enquiry: Enquiry = {
    ...entry,
    id: Date.now() + Math.floor(Math.random() * 1000),
    status: 'new',
    notes: '',
    submitted_at: new Date().toISOString(),
  };
  all.push(enquiry);
  writeEnquiries(all);
  return enquiry;
}

export function getAllEnquiries(): Enquiry[] {
  return readEnquiries().sort((a, b) => b.submitted_at.localeCompare(a.submitted_at));
}

export function updateEnquiryStatus(id: number, status: Enquiry['status'], notes?: string): void {
  writeEnquiries(readEnquiries().map(e =>
    e.id === id ? { ...e, status, notes: notes !== undefined ? notes : e.notes } : e
  ));
}

export function convertEnquiryToVenue(enquiryId: number, username: string, password: string): LocalVenueAccount {
  const enquiries = readEnquiries();
  const enquiry = enquiries.find(e => e.id === enquiryId);
  if (!enquiry) throw new Error('Enquiry not found');

  const account = registerAccount(enquiry.business_name, username, password);
  writeEnquiries(enquiries.map(e =>
    e.id === enquiryId ? { ...e, status: 'converted', converted_venue_id: account.id } : e
  ));
  return account;
}

// ─── Pricing Config ───────────────────────────────────────────────────────────

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  badge: string;           // empty string = no badge
  setupFee: string;        // empty string = "Custom Pricing"
  monthlyPrice: string;    // empty string = hidden
  yearlyPrice: string;     // empty string = hidden
  features: string[];
  cta: string;
  highlighted: boolean;
}

const DEFAULT_PRICING: PricingTier[] = [
  {
    id: 'tier_1',
    name: 'Venue / Agency',
    description: 'For clubs, bars, and promotion agencies',
    badge: 'Most Popular',
    setupFee: '',
    monthlyPrice: '',
    yearlyPrice: '',
    features: [
      'Up to 200 Custom NFC Cards',
      'Link Up to 200 Promoters to Dashboard',
      'Update Events via Your Own Dashboard',
      'Track Reviews & Signups per Promoter',
      'Multiple Landing Pages',
      'Unlimited Changes & Hosting',
      'Full Game Suite',
      'Google Maps Optimization',
      'Lead Export & CRM',
    ],
    cta: 'Find Out More',
    highlighted: true,
  },
];

const PRICING_KEY = 'promotercard_pricing_config';

export function getPricingConfig(): PricingTier[] {
  if (typeof window === 'undefined') return DEFAULT_PRICING;
  const raw = localStorage.getItem(PRICING_KEY);
  if (!raw) return DEFAULT_PRICING.map(t => ({ ...t, features: [...t.features] }));
  return safeParse<PricingTier[]>(raw, DEFAULT_PRICING.map(t => ({ ...t, features: [...t.features] })));
}

export function setPricingConfig(tiers: PricingTier[]): void {
  localStorage.setItem(PRICING_KEY, JSON.stringify(tiers));
}

// ─── Admin Auth ───────────────────────────────────────────────────────────────

const ADMIN_SESSION_KEY = 'promotercard_admin_session';
const ADMIN_IMPERSONATE_KEY = 'promotercard_admin_impersonate';
const ADMIN_CREDS = { username: 'admin', password: 'admin2024' };

export function adminLogin(username: string, password: string): boolean {
  if (username === ADMIN_CREDS.username && password === ADMIN_CREDS.password) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    return true;
  }
  return false;
}

export function adminLogout(): void {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  sessionStorage.removeItem(ADMIN_IMPERSONATE_KEY);
}

export function isAdminLoggedIn(): boolean {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

// ─── Admin Impersonation ──────────────────────────────────────────────────────

export function adminImpersonateVenue(account: LocalVenueAccount): void {
  sessionStorage.setItem(
    ADMIN_IMPERSONATE_KEY,
    JSON.stringify({ id: account.id, name: account.name, username: account.username })
  );
}

export function getAdminImpersonatedVenue(): { id: number; name: string; username: string } | null {
  const raw = sessionStorage.getItem(ADMIN_IMPERSONATE_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export function clearAdminImpersonation(): void {
  sessionStorage.removeItem(ADMIN_IMPERSONATE_KEY);
}

export function isAdminImpersonating(): boolean {
  return isAdminLoggedIn() && !!sessionStorage.getItem(ADMIN_IMPERSONATE_KEY);
}
