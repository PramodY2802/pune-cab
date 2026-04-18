import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Lead from "@/models/Lead";

interface LeadPayload {
  name: string;
  phone: string;
  pickup: string;
  drop: string;
  date: string;
  vehicleType?: string;
  message?: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validatePayload(payload: unknown): {
  valid: boolean;
  errors: string[];
  data?: LeadPayload;
} {
  if (!payload || typeof payload !== "object") {
    return { valid: false, errors: ["Invalid request payload"] };
  }

  const raw = payload as Partial<LeadPayload>;
  const errors: string[] = [];

  if (!isNonEmptyString(raw.name)) errors.push("Name is required");
  if (!isNonEmptyString(raw.phone)) errors.push("Phone is required");
  if (!isNonEmptyString(raw.pickup)) errors.push("Pickup is required");
  if (!isNonEmptyString(raw.drop)) errors.push("Drop is required");
  if (!isNonEmptyString(raw.date)) errors.push("Date is required");

  if (isNonEmptyString(raw.phone) && !/^[+\d][\d\s-]{7,}$/.test(raw.phone.trim())) {
    errors.push("Phone format is invalid");
  }

  const parsedDate = isNonEmptyString(raw.date) ? new Date(raw.date) : null;
  if (!parsedDate || Number.isNaN(parsedDate.getTime())) {
    errors.push("Date is invalid");
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    data: {
      name: raw.name!.trim(),
      phone: raw.phone!.trim(),
      pickup: raw.pickup!.trim(),
      drop: raw.drop!.trim(),
      date: raw.date!,
      vehicleType: raw.vehicleType?.trim() || undefined,
      message: raw.message?.trim() || undefined,
    },
  };
}

export async function POST(request: Request) {
  try {
    let payload: unknown;

    try {
      payload = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON body" },
        { status: 400 },
      );
    }

    const validation = validatePayload(payload);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: validation.errors,
        },
        { status: 400 },
      );
    }

    await connectToDatabase();

    const lead = await Lead.create({
      name: validation.data.name,
      phone: validation.data.phone,
      pickup: validation.data.pickup,
      drop: validation.data.drop,
      date: new Date(validation.data.date),
      vehicleType: validation.data.vehicleType,
      message: validation.data.message,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Lead submitted successfully",
        leadId: String(lead._id),
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
