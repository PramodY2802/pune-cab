import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Vehicle from "@/models/Vehicle";

const ADMIN_KEY = "8392secure";
const VEHICLE_TYPES = new Set(["Sedan", "SUV", "Crysta", "17 Seater"]);

interface VehiclePayload {
  name: string;
  type: "Sedan" | "SUV" | "Crysta" | "17 Seater";
  pricePerKm: number;
  acAvailable: boolean;
  images: string[];
  description?: string;
}

function parseAdminKey(request: Request): string {
  const url = new URL(request.url);
  return (
    request.headers.get("x-admin-key") ||
    request.headers.get("X-Admin-Key") ||
    url.searchParams.get("key") ||
    ""
  );
}

function validatePayload(input: unknown): {
  valid: boolean;
  errors: string[];
  data?: VehiclePayload;
} {
  if (!input || typeof input !== "object") {
    return { valid: false, errors: ["Invalid request payload"] };
  }

  const payload = input as Partial<VehiclePayload>;
  const errors: string[] = [];

  if (typeof payload.name !== "string" || !payload.name.trim()) {
    errors.push("Name is required");
  }

  if (typeof payload.type !== "string" || !VEHICLE_TYPES.has(payload.type)) {
    errors.push("Type must be Sedan, SUV, Crysta, or 17 Seater");
  }

  if (typeof payload.pricePerKm !== "number" || Number.isNaN(payload.pricePerKm)) {
    errors.push("pricePerKm must be a valid number");
  } else if (payload.pricePerKm < 0) {
    errors.push("pricePerKm cannot be negative");
  }

  if (typeof payload.acAvailable !== "boolean") {
    errors.push("acAvailable must be boolean");
  }

  const normalizedImages = normalizeImages((payload as { images?: unknown; image?: unknown }).images, (payload as { image?: unknown }).image);
  if (!normalizedImages.valid) {
    errors.push(...normalizedImages.errors);
  }

  if (errors.length > 0) return { valid: false, errors };

  return {
    valid: true,
    errors: [],
    data: {
      name: payload.name!.trim(),
      type: payload.type as VehiclePayload["type"],
      pricePerKm: payload.pricePerKm!,
      acAvailable: payload.acAvailable!,
      images: normalizedImages.images,
      description:
        typeof payload.description === "string" ? payload.description.trim() : "",
    },
  };
}

function normalizeImages(
  imagesValue: unknown,
  legacyImageValue?: unknown,
): { valid: true; images: string[]; errors: [] } | { valid: false; images: string[]; errors: string[] } {
  if (imagesValue === undefined) {
    if (typeof legacyImageValue === "string" && legacyImageValue.trim()) {
      return { valid: true, images: [legacyImageValue.trim()], errors: [] };
    }
    return { valid: true, images: [], errors: [] };
  }

  if (!Array.isArray(imagesValue)) {
    return {
      valid: false,
      images: [],
      errors: ["images must be an array of strings"],
    };
  }

  const invalid = imagesValue.some((img) => typeof img !== "string");
  if (invalid) {
    return {
      valid: false,
      images: [],
      errors: ["images must contain only strings"],
    };
  }

  const images = imagesValue
    .map((img) => img.trim())
    .filter((img) => img.length > 0);

  return { valid: true, images, errors: [] };
}

type RawVehicleDoc = {
  _id: unknown;
  name: string;
  type: string;
  pricePerKm: number;
  acAvailable: boolean;
  description?: string;
  createdAt?: Date | string;
  images?: unknown;
  image?: unknown;
};

function normalizeVehicleForResponse(vehicle: RawVehicleDoc) {
  const images =
    Array.isArray(vehicle.images) && vehicle.images.every((img) => typeof img === "string")
      ? vehicle.images.filter((img) => img.trim().length > 0)
      : [];

  if (images.length > 0) {
    return vehicle;
  }

  const legacyImage =
    typeof vehicle.image === "string" && vehicle.image.trim().length > 0
      ? vehicle.image.trim()
      : "";

  return {
    ...vehicle,
    images: legacyImage ? [legacyImage] : [],
  };
}

export async function GET() {
  try {
    await connectToDatabase();
    const vehicles = await Vehicle.find().sort({ createdAt: -1 }).lean();
    const normalizedVehicles = (vehicles as unknown as RawVehicleDoc[]).map(
      normalizeVehicleForResponse,
    );
    return NextResponse.json({ success: true, vehicles: normalizedVehicles }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to fetch vehicles" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const key = parseAdminKey(request);
    if (key !== ADMIN_KEY) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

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
    const vehicle = await Vehicle.create(validation.data);
    const normalizedVehicle = normalizeVehicleForResponse(vehicle.toObject() as RawVehicleDoc);

    return NextResponse.json(
      { success: true, message: "Vehicle added successfully", vehicle: normalizedVehicle },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to add vehicle" },
      { status: 500 },
    );
  }
}
