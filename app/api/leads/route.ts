import { NextRequest, NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/validations";
import { createLead, getAllLeads } from "@/services/leads";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = leadFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const lead = await createLead(parsed.data);

    return NextResponse.json(
      { success: true, message: "Lead captured successfully", id: lead.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const leads = await getAllLeads();
    return NextResponse.json({ leads }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
