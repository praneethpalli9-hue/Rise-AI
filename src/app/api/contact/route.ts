import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email("Invalid email address"),
  company: z.string().max(200).optional().default(""),
  message: z.string().min(1, "Message is required").max(5000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);

    // For now, log the submission. When you set up Prisma + PostgreSQL,
    // replace this with a database insert.
    console.log("Contact form submission:", data);

    // TODO: Add Prisma database insert here:
    // const submission = await prisma.contactSubmission.create({ data });

    // TODO: Add email notification here:
    // await sendEmail({ to: "thebramhadev@gmail.com", subject: "New contact", ... });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
