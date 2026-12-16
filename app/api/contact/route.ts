import { NextResponse } from "next/server";
import { z } from "zod";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const { fieldErrors } = z.flattenError(parsed.error);
      return NextResponse.json(
        {
          ok: false,
          message: "Please fix the highlighted fields below.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `CT-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          name: parsed.data.name,
          projectType: parsed.data.projectType,
          budget: parsed.data.budget,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process your request right now. Please try again.",
      },
      { status: 400 }
    );
  }
}