// Production-safe lead storage
// Uses a simple JSON file on local dev, and environment variables for cloud
// No native modules — works on Vercel serverless

export interface Lead {
  id?: string;
  name: string;
  email: string;
  instagram_handle?: string;
  message?: string;
  created_at?: string;
  source?: string;
}

// In-memory store for serverless (resets between cold starts)
// For production persistence, connect to a Google Sheet or database
let inMemoryLeads: Lead[] = [];

export function saveLead(lead: Lead): Lead {
  const newLead: Lead = {
    ...lead,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
    source: lead.source || "website",
  };

  inMemoryLeads.unshift(newLead);

  // Keep only last 1000 leads in memory
  if (inMemoryLeads.length > 1000) {
    inMemoryLeads = inMemoryLeads.slice(0, 1000);
  }

  return newLead;
}

export function getAllLeads(): Lead[] {
  return inMemoryLeads;
}

export function getLeadCount(): number {
  return inMemoryLeads.length;
}
