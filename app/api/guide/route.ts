import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { AGENT_GUIDE } from "@/lib/agent-guide";

export async function GET() {
  if (!(await isAuthed())) return new NextResponse("Unauthorized", { status: 401 });
  return new NextResponse(AGENT_GUIDE, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="AGENT_INSTRUCTIONS.md"',
    },
  });
}
