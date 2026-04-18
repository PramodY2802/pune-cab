"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type VehicleType = "Sedan" | "SUV" | "Crysta" | "17 Seater";

type Vehicle = {
  _id: string;
  name: string;
  type: VehicleType;
  pricePerKm: number;
  acAvailable: boolean;
  images?: string[];
  image?: string;
  description?: string;
  createdAt: string;
};

type VehicleFormState = {
  name: string;
  type: VehicleType;
  pricePerKm: string;
  acAvailable: boolean;
  images: string[];
  description: string;
};

const INITIAL_FORM: VehicleFormState = {
  name: "",
  type: "Sedan",
  pricePerKm: "",
  acAvailable: true,
  images: [""],
  description: "",
};

const ADMIN_KEY = "8392secure";

function normalizeVehicleImages(vehicle: Vehicle): string[] {
  if (Array.isArray(vehicle.images) && vehicle.images.length > 0) {
    return vehicle.images.filter((img) => typeof img === "string" && img.trim().length > 0);
  }
  if (typeof vehicle.image === "string" && vehicle.image.trim().length > 0) {
    return [vehicle.image.trim()];
  }
  return [];
}

export default function AdminVehiclePage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);
  const [form, setForm] = useState<VehicleFormState>(INITIAL_FORM);

  const isEditing = useMemo(() => Boolean(editingVehicleId), [editingVehicleId]);

  async function fetchVehicles() {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/vehicles", { cache: "no-store" });
      const json = (await response.json()) as {
        success?: boolean;
        vehicles?: Vehicle[];
        message?: string;
      };

      if (!response.ok || !json.success) {
        throw new Error(json.message || "Failed to fetch vehicles");
      }

      setVehicles(Array.isArray(json.vehicles) ? json.vehicles : []);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to fetch vehicles",
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchVehicles();
  }, []);

  function updateForm<K extends keyof VehicleFormState>(
    key: K,
    value: VehicleFormState[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateImageAt(index: number, value: string) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.map((img, idx) => (idx === index ? value : img)),
    }));
  }

  function addImageField() {
    setForm((prev) => ({ ...prev, images: [...prev.images, ""] }));
  }

  function removeImageField(index: number) {
    setForm((prev) => {
      const next = prev.images.filter((_, idx) => idx !== index);
      return {
        ...prev,
        images: next.length > 0 ? next : [""],
      };
    });
  }

  function resetForm() {
    setForm(INITIAL_FORM);
    setEditingVehicleId(null);
  }

  function validateForm(): string | null {
    if (!form.name.trim()) return "Vehicle name is required";
    if (!form.pricePerKm.trim()) return "Price per km is required";
    const parsedPrice = Number(form.pricePerKm);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      return "Price per km must be a valid positive number";
    }

    const nonEmptyImages = form.images
      .map((img) => img.trim())
      .filter((img) => img.length > 0);
    const hasInvalidImage = nonEmptyImages.some((img) => {
      try {
        new URL(img);
        return false;
      } catch {
        return true;
      }
    });
    if (hasInvalidImage) {
      return "All image URLs must be valid URLs";
    }

    return null;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsSubmitting(true);

    const payload = {
      name: form.name.trim(),
      type: form.type,
      pricePerKm: Number(form.pricePerKm),
      acAvailable: form.acAvailable,
      images: form.images.map((img) => img.trim()).filter((img) => img.length > 0),
      description: form.description.trim(),
    };

    const endpoint = isEditing
      ? `/api/vehicles/${editingVehicleId}?key=${ADMIN_KEY}`
      : `/api/vehicles?key=${ADMIN_KEY}`;
    const method = isEditing ? "PUT" : "POST";

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": ADMIN_KEY,
        },
        body: JSON.stringify(payload),
      });

      const json = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: string[];
      };

      if (!response.ok || !json.success) {
        const serverError =
          Array.isArray(json.errors) && json.errors.length > 0
            ? json.errors[0]
            : json.message || "Failed to save vehicle";
        throw new Error(serverError);
      }

      setSuccessMessage(isEditing ? "Vehicle updated" : "Vehicle created");
      resetForm();
      await fetchVehicles();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Failed to save");
    } finally {
      setIsSubmitting(false);
    }
  }

  function startEdit(vehicle: Vehicle) {
    const vehicleImages = normalizeVehicleImages(vehicle);
    setEditingVehicleId(vehicle._id);
    setForm({
      name: vehicle.name,
      type: vehicle.type,
      pricePerKm: String(vehicle.pricePerKm),
      acAvailable: vehicle.acAvailable,
      images: vehicleImages.length > 0 ? vehicleImages : [""],
      description: vehicle.description || "",
    });
    setSuccessMessage("");
    setErrorMessage("");
  }

  async function handleDelete(vehicleId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this vehicle?",
    );
    if (!confirmed) return;

    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch(`/api/vehicles/${vehicleId}?key=${ADMIN_KEY}`, {
        method: "DELETE",
        headers: {
          "x-admin-key": ADMIN_KEY,
        },
      });
      const json = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !json.success) {
        throw new Error(json.message || "Failed to delete vehicle");
      }

      setSuccessMessage("Vehicle deleted");
      if (editingVehicleId === vehicleId) {
        resetForm();
      }
      await fetchVehicles();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to delete vehicle",
      );
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <header className="mb-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
          Secure Admin Panel
        </p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          Vehicle Management Dashboard
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-700">
          Add, edit, and delete vehicles. Update price per km, AC availability,
          and manage multiple Cloudinary image URLs for each vehicle.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.1fr,1.9fr]">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-xl font-semibold">
            {isEditing ? "Edit Vehicle" : "Add Vehicle"}
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Add one or more image URLs (Cloudinary-ready).
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <label className="block text-sm font-medium text-zinc-800">
              Name
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateForm("name", e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
                required
              />
            </label>

            <label className="block text-sm font-medium text-zinc-800">
              Type
              <select
                value={form.type}
                onChange={(e) => updateForm("type", e.target.value as VehicleType)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
              >
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Crysta">Crysta</option>
                <option value="17 Seater">17 Seater</option>
              </select>
            </label>

            <label className="block text-sm font-medium text-zinc-800">
              Price Per KM
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.pricePerKm}
                onChange={(e) => updateForm("pricePerKm", e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
                required
              />
            </label>

            <label className="flex items-center gap-2 text-sm font-medium text-zinc-800">
              <input
                type="checkbox"
                checked={form.acAvailable}
                onChange={(e) => updateForm("acAvailable", e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300"
              />
              AC Available
            </label>

            <div className="space-y-3">
              <p className="text-sm font-medium text-zinc-800">Images</p>
              {form.images.map((img, index) => (
                <div key={`image-field-${index}`} className="space-y-2 rounded-lg border border-zinc-200 p-3">
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={img}
                      onChange={(e) => updateImageAt(index, e.target.value)}
                      placeholder="https://res.cloudinary.com/..."
                      className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeImageField(index)}
                      className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 transition hover:border-red-500"
                    >
                      Remove
                    </button>
                  </div>
                  {img.trim() ? (
                    <div className="relative h-20 w-28 overflow-hidden rounded-md border border-zinc-200">
                      <Image
                        src={img.trim()}
                        alt={`Vehicle image preview ${index + 1}`}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              ))}
              <button
                type="button"
                onClick={addImageField}
                className="rounded-lg border border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-500"
              >
                Add Image
              </button>
            </div>

            <label className="block text-sm font-medium text-zinc-800">
              Description
              <textarea
                value={form.description}
                onChange={(e) => updateForm("description", e.target.value)}
                className="mt-1 min-h-24 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
              />
            </label>

            {errorMessage ? (
              <p className="text-sm font-medium text-red-600">{errorMessage}</p>
            ) : null}
            {successMessage ? (
              <p className="text-sm font-medium text-green-600">{successMessage}</p>
            ) : null}

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Saving..."
                  : isEditing
                    ? "Update Vehicle"
                    : "Add Vehicle"}
              </button>
              {isEditing ? (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:border-zinc-500"
                >
                  Cancel Edit
                </button>
              ) : null}
            </div>
          </form>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">All Vehicles</h2>
            <button
              type="button"
              onClick={fetchVehicles}
              className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-zinc-500"
            >
              Refresh
            </button>
          </div>

          {isLoading ? (
            <p className="text-sm text-zinc-600">Loading vehicles...</p>
          ) : vehicles.length === 0 ? (
            <p className="text-sm text-zinc-600">
              No vehicles found. Add your first vehicle.
            </p>
          ) : (
            <div className="space-y-3">
              {vehicles.map((vehicle) => {
                const vehicleImages = normalizeVehicleImages(vehicle);
                const primaryImage = vehicleImages[0];
                return (
                  <article
                    key={vehicle._id}
                    className="rounded-xl border border-zinc-200 p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{vehicle.name}</h3>
                        <p className="text-sm text-zinc-600">
                          {vehicle.type} | {vehicle.pricePerKm} / KM |{" "}
                          {vehicle.acAvailable ? "AC" : "Non AC"}
                        </p>
                        {vehicle.description ? (
                          <p className="mt-2 text-sm text-zinc-700">
                            {vehicle.description}
                          </p>
                        ) : null}
                        {primaryImage ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {vehicleImages.map((img, index) => (
                              <div
                                key={`${vehicle._id}-img-${index}`}
                                className="relative h-16 w-20 overflow-hidden rounded-md border border-zinc-200"
                              >
                                <Image
                                  src={img}
                                  alt={`${vehicle.name} ${vehicle.type} image ${index + 1}`}
                                  fill
                                  unoptimized
                                  className="object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(vehicle)}
                          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-zinc-500"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(vehicle._id)}
                          className="rounded-md border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:border-red-500"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
