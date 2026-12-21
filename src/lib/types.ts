export type TipProvider =
  | "venmo"
  | "cashapp"
  | "paypal"
  | "buymeacoffee"
  | "zelle"
  | "custom";

export interface TipLink {
  provider: TipProvider;
  handle_or_url: string;
  label?: string;
}

export type FeedSort = "top" | "rising" | "new";

export interface FeedPick {
  id: string;
  user_id: string;
  username: string | null;
  tip_links: TipLink[] | null;
  title: string;
  sport: string | null;
  status: string;
  upvotes: number;
  tails_count: number;
  created_at: string;
}
