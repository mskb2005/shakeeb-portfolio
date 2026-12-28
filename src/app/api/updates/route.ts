import { NextResponse } from "next/server";

const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTXzJkXvk4ukBWdV3d0DbKP_C00M6W1CMUxlk28NMQ2Mu-BRdvF3aV1zuJcjmOu_lCAtYNPQb1I6d/pub?gid=0&single=true&output=csv";

export interface PortfolioUpdate {
  type: string;
  title: string;
  organization: string;
  date: string;
  status: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  credentialId: string;
}

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && next === "\n") i++;
      row.push(cell.trim());
      if (row.some((value) => value.length > 0)) {
        rows.push(row);
      }
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }

  row.push(cell.trim());
  if (row.some((value) => value.length > 0)) {
    rows.push(row);
  }

  return rows;
}

export async function GET() {
  try {
    const res = await fetch(SHEET_CSV_URL, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json({ updates: [] }, { status: 200 });
    }

    const csvText = await res.text();
    const rows = parseCsvRows(csvText);

    if (rows.length <= 1) {
      return NextResponse.json({ updates: [] }, { status: 200 });
    }

    const updates: PortfolioUpdate[] = rows
      .slice(1)
      .map((cols) => ({
        type: cols[0] || "Update",
        title: cols[1] || "",
        organization: cols[2] || "",
        date: cols[3] || "",
        status: cols[4] || "",
        description: cols[5] || "",
        imageUrl: cols[6] || "",
        linkUrl: cols[7] || "",
        credentialId: cols[8] || "",
      }))
      .filter((item) => item.title.length > 0);

    return NextResponse.json({ updates });
  } catch {
    return NextResponse.json({ updates: [] }, { status: 200 });
  }
}