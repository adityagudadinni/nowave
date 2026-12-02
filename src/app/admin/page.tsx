"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { StoredTrialRequest } from "@/lib/validation";
import {
  LogOut,
  User,
  Phone,
  MapPin,
  Layers,
  Sparkles,
  RefreshCw,
  Search,
  Filter,
  Trash2,
  Mail,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<StoredTrialRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [clearingAll, setClearingAll] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setErrorBanner(null);
    try {
      const res = await fetch("/api/admin/leads", {
        credentials: "include",
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErrorBanner(data?.error || `Failed to load leads (${res.status})`);
        setLeads([]);
        return;
      }
      if (data && Array.isArray(data.leads)) {
        setLeads(data.leads);
      } else {
        setLeads([]);
      }
    } catch {
      setErrorBanner("Network error while fetching leads from Supabase.");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    if (!confirmClearAll) return;
    const timer = setTimeout(() => setConfirmClearAll(false), 5000);
    return () => clearTimeout(timer);
  }, [confirmClearAll]);

  const handleStatusChange = async (id: string, newStatus: StoredTrialRequest["status"]) => {
    setUpdatingId(id);
    setErrorBanner(null);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorBanner(data?.error || `Failed to update status (${res.status})`);
        return;
      }
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l))
      );
      setNotice(`Lead status updated to ${newStatus.replace("_", " ")}`);
      setTimeout(() => setNotice(null), 3000);
    } catch {
      setErrorBanner("Network error while updating lead status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteLead = async (id: string, venueName: string) => {
    setDeletingId(id);
    setErrorBanner(null);
    try {
      const res = await fetch(`/api/admin/leads?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorBanner(data?.error || `Failed to delete lead (${res.status})`);
        return;
      }
      setLeads((prev) => prev.filter((l) => l.id !== id));
      setNotice(`Lead for "${venueName}" deleted.`);
      setTimeout(() => setNotice(null), 3000);
    } catch {
      setErrorBanner("Network error while deleting lead.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleClearAll = async () => {
    if (!confirmClearAll) {
      setConfirmClearAll(true);
      return;
    }

    setClearingAll(true);
    setErrorBanner(null);
    try {
      const res = await fetch("/api/admin/leads?all=true", {
        method: "DELETE",
        credentials: "include",
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorBanner(data?.error || `Failed to clear leads (${res.status})`);
        return;
      }
      setLeads([]);
      setConfirmClearAll(false);
      setNotice("All leads cleared from database.");
      setTimeout(() => setNotice(null), 3000);
    } catch {
      setErrorBanner("Network error while clearing leads.");
    } finally {
      setClearingAll(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", {
      method: "POST",
      credentials: "include",
    });
    router.push("/admin/login");
    router.refresh();
  };

  const filteredLeads = Array.isArray(leads)
    ? leads.filter((lead) => {
        const matchesSearch =
          (lead.venueName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (lead.contactName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (lead.area || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (lead.phone || "").includes(searchTerm) ||
          (lead.email || "").toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
    : [];

  const getStatusBadge = (status: StoredTrialRequest["status"]) => {
    switch (status) {
      case "new":
        return "bg-burgundy text-cream-beige-light border-burgundy";
      case "contacted":
        return "bg-burgundy-blush text-burgundy border-burgundy/40";
      case "trial_dispatched":
        return "bg-cream-beige text-burgundy-ink border-border-editorial";
      case "active_pilot":
        return "bg-sage-grey-mist text-sage-grey-text border-sage-grey";
      case "converted":
        return "bg-sage-grey text-burgundy-ink border-sage-grey-dark";
      case "closed":
        return "bg-sage-grey-mist/60 text-burgundy-caption border-border-editorial";
    }
  };

  return (
    <div className="min-h-screen bg-cream-beige-light text-burgundy-ink">
      {/* Top Admin Nav (Deep Burgundy Header) */}
      <header className="border-b border-burgundy-hover wood-accent-gradient sticky top-0 z-30 shadow-sm text-cream-beige-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-cream-beige/60 shrink-0 bg-burgundy-hover">
                <Image
                  src="/images/nowave-logo.png"
                  alt="NoWave Official Emblem"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-serif tracking-[0.25em] text-lg font-bold text-cream-beige-light group-hover:text-cream-beige transition-colors">
                NOWAVE
              </span>
            </Link>
            <span className="text-[10px] sm:text-[11px] bg-cream-beige/15 text-cream-beige px-2 sm:px-2.5 py-0.5 rounded-full border border-cream-beige/35 uppercase font-mono tracking-wider font-semibold">
              Admin Ops
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => fetchLeads()}
              disabled={loading}
              className="p-2 rounded-lg bg-burgundy-hover/80 border border-cream-beige/25 text-cream-beige-light hover:text-cream-beige transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
              title="Refresh leads"
              aria-label="Refresh leads"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs text-cream-beige-light hover:text-cream-beige px-3 py-2 rounded-lg border border-cream-beige/25 hover:border-cream-beige/60 transition-colors min-h-[40px]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Error alert banner */}
        {errorBanner && (
          <div
            role="alert"
            className="mb-6 p-3.5 rounded-xl bg-burgundy-blush border border-burgundy/40 text-burgundy text-xs flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-burgundy shrink-0" />
              <span>{errorBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorBanner(null)}
              className="text-burgundy hover:text-burgundy-hover px-2 py-1 text-xs font-semibold shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Notice banner */}
        {notice && (
          <div className="mb-6 p-3 rounded-xl bg-sage-grey-mist border border-sage-grey text-sage-grey-text text-xs flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-burgundy shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-border-editorial">
            <div className="text-[11px] sm:text-xs uppercase text-burgundy-caption font-semibold">Total Venue Leads</div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-burgundy-ink mt-1">{leads.length}</div>
          </div>
          <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-border-editorial">
            <div className="text-[11px] sm:text-xs uppercase text-burgundy font-semibold">New Inquiries</div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-burgundy mt-1">
              {leads.filter((l) => l.status === "new").length}
            </div>
          </div>
          <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-border-editorial">
            <div className="text-[11px] sm:text-xs uppercase text-sage-grey-text font-semibold">Active Pilots</div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-sage-grey-text mt-1">
              {leads.filter((l) => l.status === "active_pilot" || l.status === "trial_dispatched").length}
            </div>
          </div>
          <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-border-editorial">
            <div className="text-[11px] sm:text-xs uppercase text-burgundy-caption font-semibold">Tables Pipeline</div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-burgundy-ink mt-1">
              {leads.reduce((acc, curr) => acc + (curr.tablesCount || 0), 0)}
            </div>
          </div>
        </div>

        {/* Filters, Search & Bulk Clear */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-stretch sm:items-center mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-burgundy-caption absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search venue, contact, area, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-border-editorial rounded-xl pl-10 pr-4 py-2.5 text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 focus:border-burgundy focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-burgundy shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="flex-1 sm:w-auto bg-white border border-border-editorial rounded-xl px-4 py-2.5 text-base sm:text-sm text-burgundy-ink focus:border-burgundy focus:outline-none min-h-[42px]"
            >
              <option value="all">All Statuses ({leads.length})</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="trial_dispatched">Trial Dispatched</option>
              <option value="active_pilot">Active Pilot</option>
              <option value="converted">Converted</option>
              <option value="closed">Closed</option>
            </select>

            {leads.length > 0 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleClearAll}
                  disabled={clearingAll}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors min-h-[42px] whitespace-nowrap flex items-center gap-1.5 disabled:opacity-50 ${
                    confirmClearAll
                      ? "bg-burgundy hover:bg-burgundy-hover text-cream-beige-light border-burgundy"
                      : "bg-burgundy-blush hover:bg-burgundy/15 text-burgundy border-burgundy/40"
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {clearingAll
                      ? "Clearing..."
                      : confirmClearAll
                      ? "Confirm Clear All?"
                      : "Clear All"}
                  </span>
                </button>
                {confirmClearAll && !clearingAll && (
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(false)}
                    className="px-2.5 py-2.5 rounded-xl text-xs text-burgundy-ink hover:text-burgundy bg-white border border-border-editorial min-h-[42px]"
                  >
                    Cancel
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Leads Cards */}
        {loading ? (
          <div className="text-center py-20 text-burgundy-caption">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto text-burgundy mb-3" />
            <p>Fetching leads from Supabase...</p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="text-center py-20 glass-panel rounded-2xl border border-border-editorial">
            <p className="text-burgundy-caption">
              {leads.length === 0
                ? "No trial requests yet."
                : "No trial requests match your current search."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="glass-panel rounded-2xl p-5 sm:p-6 border border-border-editorial flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 hover:border-burgundy/50 transition-all shadow-sm"
              >
                <div className="space-y-2.5 w-full lg:flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="text-lg sm:text-xl font-serif font-bold text-burgundy-ink">
                      {lead.venueName}
                    </span>
                    <span
                      className={`text-[11px] sm:text-xs px-2.5 py-0.5 rounded-full border font-semibold uppercase tracking-wider ${getStatusBadge(
                        lead.status
                      )}`}
                    >
                      {lead.status.replace("_", " ")}
                    </span>
                    <span className="text-[11px] text-burgundy-caption font-mono">
                      {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-burgundy-ink/90">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-burgundy shrink-0" />
                      <span>{lead.contactName} ({lead.role})</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-sage-grey-text shrink-0" />
                      <a
                        href={`tel:+91${lead.phone}`}
                        className="inline-flex items-center min-h-[32px] py-1 hover:text-burgundy underline underline-offset-2 font-mono font-medium"
                      >
                        +91 {lead.phone}
                      </a>
                    </span>
                    {lead.email && (
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-sage-grey-text shrink-0" />
                        <a
                          href={`mailto:${lead.email}`}
                          className="inline-flex items-center min-h-[32px] py-1 hover:text-burgundy underline underline-offset-2 truncate max-w-[200px]"
                        >
                          {lead.email}
                        </a>
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-burgundy shrink-0" />
                      <span>{lead.area}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-burgundy shrink-0" />
                      <span>{lead.tablesCount} Tables</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-burgundy shrink-0" />
                      <span>{lead.ambientColor}</span>
                    </span>
                  </div>

                  {lead.notes && (
                    <p className="text-xs text-burgundy-ink/90 italic bg-cream-beige/45 p-2.5 rounded-lg border border-border-editorial">
                      &quot;{lead.notes}&quot;
                    </p>
                  )}
                </div>

                {/* Status Updater Dropdown, WhatsApp Direct Link & Delete */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-start gap-2.5 w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-t-0 border-border-editorial">
                  <a
                    href={`https://wa.me/91${lead.phone}?text=${encodeURIComponent(
                      `Hi ${lead.contactName}! Reaching out from NoWave Bengaluru regarding the free trial lamps for ${lead.venueName}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial text-center px-3.5 py-2.5 rounded-xl bg-sage-grey-mist hover:bg-sage-grey text-sage-grey-text hover:text-burgundy-ink text-xs font-semibold border border-sage-grey transition-colors min-h-[42px] flex items-center justify-center"
                  >
                    WhatsApp Lead
                  </a>

                  <select
                    value={lead.status}
                    disabled={updatingId === lead.id}
                    onChange={(e) =>
                      handleStatusChange(lead.id, e.target.value as StoredTrialRequest["status"])
                    }
                    className="flex-1 sm:flex-initial bg-white border border-border-editorial rounded-xl px-3 py-2.5 text-xs text-burgundy-ink focus:border-burgundy focus:outline-none min-h-[42px]"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="trial_dispatched">Dispatched</option>
                    <option value="active_pilot">Active Pilot</option>
                    <option value="converted">Converted</option>
                    <option value="closed">Closed</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDeleteLead(lead.id, lead.venueName)}
                    disabled={deletingId === lead.id}
                    title="Delete lead record"
                    className="p-2.5 rounded-xl bg-burgundy-blush hover:bg-burgundy text-burgundy hover:text-cream-beige-light border border-burgundy/35 transition-colors min-h-[42px] min-w-[42px] flex items-center justify-center shrink-0 disabled:opacity-50"
                    aria-label="Delete lead"
                  >
                    <Trash2 className={`w-4 h-4 ${deletingId === lead.id ? "animate-pulse" : ""}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
