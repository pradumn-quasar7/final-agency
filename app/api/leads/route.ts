import { NextRequest, NextResponse } from "next/server";
import { getAllLeads, getLeadCount } from "@/lib/db";

export async function GET(request: NextRequest) {
  // Simple auth check via query param or header
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "tribehunt2024";

  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const leads = getAllLeads();
    const count = getLeadCount();

    return NextResponse.json({
      total: count,
      leads,
    });
  } catch (error) {
    console.error("Leads API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch leads" },
      { status: 500 }
    );
  }
}
