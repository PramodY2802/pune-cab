"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Vehicle = {
  _id: string;
  name: string;
  type: "Sedan" | "SUV" | "Crysta" | "17 Seater";
  pricePerKm: number;
  acAvailable: boolean;
  images?: string[];
  image?: string;
  description?: string;
  createdAt: string;
};

function getVehicleImages(vehicle: Vehicle): string[] {
  if (Array.isArray(vehicle.images) && vehicle.images.length > 0) {
    return vehicle.images.filter((img) => typeof img === "string" && img.trim().length > 0);
  }
  if (typeof vehicle.image === "string" && vehicle.image.trim().length > 0) {
    return [vehicle.image.trim()];
  }
  return [];
}

export default function DynamicVehiclePricing() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadVehicles() {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch("/api/vehicles", { cache: "no-store" });
        const json = (await response.json()) as {
          success?: boolean;
          vehicles?: Vehicle[];
          message?: string;
        };

        if (!response.ok || !json.success) {
          throw new Error(json.message || "Failed to load vehicle pricing");
        }

        if (mounted) {
          setVehicles(Array.isArray(json.vehicles) ? json.vehicles : []);
        }
      } catch (err) {
        if (mounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load vehicle pricing",
          );
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    loadVehicles();

    return () => {
      mounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="mt-6 rounded-xl border border-zinc-200 p-6 text-sm text-zinc-600">
        Loading live pricing...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (vehicles.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-zinc-200 p-6 text-sm text-zinc-600">
        No vehicles configured yet. Add vehicles from admin panel.
      </div>
    );
  }

  return (
    <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200">
      <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
        <thead className="bg-zinc-100 text-zinc-800">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              Vehicle
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Type
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Price/KM
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              AC
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Description
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 bg-white text-zinc-700">
          {vehicles.map((vehicle) => {
            const images = getVehicleImages(vehicle);
            const primaryImage = images[0];

            return (
              <tr key={vehicle._id}>
                <td className="px-4 py-3 font-medium text-zinc-900">
                  <div className="space-y-2">
                    <p>{vehicle.name}</p>
                    {primaryImage ? (
                      <div className="space-y-2">
                        <div className="relative h-20 w-28 overflow-hidden rounded-md border border-zinc-200">
                          <Image
                            src={primaryImage}
                            alt={`${vehicle.name} ${vehicle.type} main image`}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        {images.length > 1 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {images.slice(1).map((img, index) => (
                              <div
                                key={`${vehicle._id}-thumb-${index}`}
                                className="relative h-10 w-12 overflow-hidden rounded border border-zinc-200"
                              >
                                <Image
                                  src={img}
                                  alt={`${vehicle.name} ${vehicle.type} thumbnail ${index + 2}`}
                                  fill
                                  unoptimized
                                  className="object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </td>
                <td className="px-4 py-3">{vehicle.type}</td>
                <td className="px-4 py-3">{vehicle.pricePerKm} / KM</td>
                <td className="px-4 py-3">
                  {vehicle.acAvailable ? (
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                      AC
                    </span>
                  ) : (
                    <span className="rounded-full bg-zinc-200 px-2 py-1 text-xs font-semibold text-zinc-700">
                      Non AC
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">{vehicle.description || "-"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
