import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Vehicle from "@/models/Vehicle";

const ADMIN_KEY = "8392secure";
const VEHICLE_TYPES = new Set(["Sedan", "SUV", "Crysta", "17 Seater"]);

interface UpdateVehiclePayload {
  name?: string;
  type?: "Sedan" | "SUV" | "Crysta" | "17 Seater";
  pricePerKm?: number;
  acAvailable?: boolean;
  images?: string[];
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

function validateUpdatePayload(input: unknown): {
  valid: boolean;
  errors: string[];
  data?: UpdateVehiclePayload;
} {
  if (!input || typeof input !== "object") {
    return { valid: false, errors: ["Invalid request payload"] };
  }

  const payload = input as UpdateVehiclePayload;
  const errors: string[] = [];
  const data: UpdateVehiclePayload = {};

  if (payload.name !== undefined) {
    if (typeof payload.name !== "string" || !payload.name.trim()) {
      errors.push("Name must be a non-empty string");
    } else {
      data.name = payload.name.trim();
    }
  }

  if (payload.type !== undefined) {
    if (typeof payload.type !== "string" || !VEHICLE_TYPES.has(payload.type)) {
      errors.push("Type must be Sedan, SUV, Crysta, or 17 Seater");
    } else {
      data.type = payload.type;
    }
  }

  if (payload.pricePerKm !== undefined) {
    if (typeof payload.pricePerKm !== "number" || Number.isNaN(payload.pricePerKm)) {
      errors.push("pricePerKm must be a valid number");
    } else if (payload.pricePerKm < 0) {
      errors.push("pricePerKm cannot be negative");
    } else {
      data.pricePerKm = payload.pricePerKm;
    }
  }

  if (payload.acAvailable !== undefined) {
    if (typeof payload.acAvailable !== "boolean") {
      errors.push("acAvailable must be boolean");
    } else {
      data.acAvailable = payload.acAvailable;
    }
  }

  if (payload.images !== undefined) {
    const normalizedImages = normalizeImages(payload.images);
    if (!normalizedImages.valid) {
      errors.push(...normalizedImages.errors);
    } else {
      data.images = normalizedImages.images;
    }
  } else if ("image" in (payload as Record<string, unknown>)) {
    const legacyImage = (payload as { image?: unknown }).image;
    if (typeof legacyImage === "string") {
      data.images = legacyImage.trim() ? [legacyImage.trim()] : [];
    } else if (legacyImage !== undefined) {
      errors.push("image must be a string");
    }
  }

  if (payload.description !== undefined) {
    if (typeof payload.description !== "string") {
      errors.push("description must be a string");
    } else {
      data.description = payload.description.trim();
    }
  }

  if (Object.keys(data).length === 0) {
    errors.push("No valid fields provided for update");
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, errors: [], data };
}

function normalizeImages(
  imagesValue: unknown,
): { valid: true; images: string[]; errors: [] } | { valid: false; images: string[]; errors: string[] } {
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

  if (images.length > 0) return vehicle;

  const legacyImage =
    typeof vehicle.image === "string" && vehicle.image.trim().length > 0
      ? vehicle.image.trim()
      : "";

  return {
    ...vehicle,
    images: legacyImage ? [legacyImage] : [],
  };
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const key = parseAdminKey(request);
    if (key !== "8392secure") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const { id } = await context.params;
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Vehicle id is required" },
        { status: 400 },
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

    const validation = validateUpdatePayload(payload);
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
    const updatedVehicle = await Vehicle.findByIdAndUpdate(id, validation.data, {
      new: true,
      runValidators: true,
    });

    if (!updatedVehicle) {
      return NextResponse.json(
        { success: false, message: "Vehicle not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Vehicle updated successfully",
        vehicle: normalizeVehicleForResponse(updatedVehicle.toObject() as RawVehicleDoc),
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update vehicle" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const key = parseAdminKey(request);
    if (key !== ADMIN_KEY) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const { id } = await context.params;
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Vehicle id is required" },
        { status: 400 },
      );
    }

    await connectToDatabase();
    const deletedVehicle = await Vehicle.findByIdAndDelete(id);

    if (!deletedVehicle) {
      return NextResponse.json(
        { success: false, message: "Vehicle not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, message: "Vehicle deleted successfully" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete vehicle" },
      { status: 500 },
    );
  }
}
