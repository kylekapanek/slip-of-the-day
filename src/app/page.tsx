"use client";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { PickCard } from "@/components/PickCard";
import type { FeedPick, FeedSort } from "@/lib/types";
export default function HomePage() {
  const [picks, setPicks] = useState<FeedPick[]>([]);
  const [sort, setSort] = useState<FeedSort>("top");
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [authStatus, setAuthStatus] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const supabase = useMemo(() => createClient(), []);
  useEffect(() => { supabase.auth.getUser().then(({ data }) => setUserEmail(data.user?.email ?? null)); }, [supabase]);
  useEffect(() => { let active = true; setLoading(true); const col = sort === "new" ? "created_at" : sort === "rising" ? "tails_count" : "upvotes"; supabase.from("feed_picks").select("*").order(col, { ascending: false }).limit(25).then(({ data, error }) => { if (!active) return; if (!error && data) setPicks(data as FeedPick[]); setLoading(false); }); return () => { active = false; }; }, [sort, supabase]);
  async function handleSignIn(e: React.FormEvent) { e.preventDefault(); if (!email.trim()) return; setAuthStatus("Sending magic link..."); const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: `${window.location.origin}/auth/callback` } }); setAuthStatus(error ? error.message : "Check your email for the sign-in link."); }
  async function handleSignOut() { await supabase.auth.signOut(); setUserEmail(null); }
  return (<main className="mx-auto min-h-screen max-w-3xl px-4 py-10 text-zinc-100"><header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6"><div><h1 className="text-2xl font-bold tracking-tight text-white">Slip of the Day</h1><p className="text-sm text-zinc-400">Daily slips, community tails, and direct tip jars.</p></div>{userEmail ? <div className="flex items-center gap-3 text-xs"><span className="text-zinc-300">{userEmail}</span><button type="button" onClick={handleSignOut} className="rounded-md border border-zinc-700 px-3 py-1.5 text-zinc-200 hover:bg-zinc-900">Sign out</button></div> : <form onSubmit={handleSignIn} className="flex items-center gap-2"><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-sm text-white placeholder:text-zinc-500" /><button type="submit" className="rounded-md bg-white px-3 py-1.5 text-sm font-medium text-zinc-950 hover:bg-zinc-200">Sign in</button></form>}</header>{authStatus && <p className="mt-4 rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-300">{authStatus}</p>}<div className="mt-6 flex items-center gap-2">{(["top", "rising", "new"] as FeedSort[]).map((tab) => <button key={tab} type="button" onClick={() => setSort(tab)} className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${sort === tab ? "bg-white text-zinc-950" : "border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700"}`}>{tab}</button>)}</div><section className="mt-6 space-y-3">{loading ? <p className="text-sm text-zinc-400">Loading slips...</p> : picks.length === 0 ? <div className="rounded-xl border border-dashed border-zinc-800 p-8 text-center text-sm text-zinc-400">No slips in the feed yet.</div> : picks.map((pick) => <PickCard key={pick.id} pick={pick} />)}</section></main>);
}
