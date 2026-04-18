"use client";

import { useState } from "react";

type FormState = {
  name: string;
  phone: string;
  pickup: string;
  drop: string;
  date: string;
  vehicleType: string;
  message: string;
};

const INITIAL_FORM_STATE: FormState = {
  name: "",
  phone: "",
  pickup: "",
  drop: "",
  date: "",
  vehicleType: "",
  message: "",
};

export default function LeadForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function hasRequiredFields(data: FormState): boolean {
    return Boolean(
      data.name.trim() &&
        data.phone.trim() &&
        data.pickup.trim() &&
        data.drop.trim() &&
        data.date.trim(),
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (!hasRequiredFields(form)) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          pickup: form.pickup.trim(),
          drop: form.drop.trim(),
          date: form.date,
          vehicleType: form.vehicleType.trim() || undefined,
          message: form.message.trim() || undefined,
        }),
      });

      const json = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: string[];
      };

      if (!response.ok || !json.success) {
        const errorFromServer =
          Array.isArray(json.errors) && json.errors.length > 0
            ? json.errors[0]
            : json.message || "Failed to submit lead.";
        setErrorMessage(errorFromServer);
        return;
      }

      setSuccessMessage("Thanks! Your request was submitted successfully.");
      setForm(INITIAL_FORM_STATE);
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-8">
      <h2 className="text-2xl font-semibold md:text-3xl">Get Instant Cab Quote</h2>
      <p className="mt-2 text-sm text-zinc-600">
        Fill your trip details and our team will contact you quickly.
      </p>

      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit} noValidate>
        <label className="text-sm font-medium text-zinc-800">
          Name <span className="text-red-600">*</span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
            placeholder="Your full name"
            required
          />
        </label>

        <label className="text-sm font-medium text-zinc-800">
          Phone <span className="text-red-600">*</span>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
            placeholder="10-digit mobile number"
            required
          />
        </label>

        <label className="text-sm font-medium text-zinc-800">
          Pickup <span className="text-red-600">*</span>
          <input
            type="text"
            value={form.pickup}
            onChange={(e) => updateField("pickup", e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
            placeholder="Pickup location"
            required
          />
        </label>

        <label className="text-sm font-medium text-zinc-800">
          Drop <span className="text-red-600">*</span>
          <input
            type="text"
            value={form.drop}
            onChange={(e) => updateField("drop", e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
            placeholder="Drop location"
            required
          />
        </label>

        <label className="text-sm font-medium text-zinc-800">
          Travel Date <span className="text-red-600">*</span>
          <input
            type="date"
            value={form.date}
            onChange={(e) => updateField("date", e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
            required
          />
        </label>

        <label className="text-sm font-medium text-zinc-800">
          Vehicle Type
          <select
            value={form.vehicleType}
            onChange={(e) => updateField("vehicleType", e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
          >
            <option value="">Select vehicle</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Innova">Innova</option>
            <option value="17 Seater">17 Seater</option>
          </select>
        </label>

        <label className="text-sm font-medium text-zinc-800 md:col-span-2">
          Message
          <textarea
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="mt-1 min-h-28 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none transition focus:border-zinc-500"
            placeholder="Any specific requirement"
          />
        </label>

        {errorMessage ? (
          <p className="text-sm font-medium text-red-600 md:col-span-2">{errorMessage}</p>
        ) : null}

        {successMessage ? (
          <p className="text-sm font-medium text-green-600 md:col-span-2">{successMessage}</p>
        ) : null}

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit Lead"}
          </button>
        </div>
      </form>
    </section>
  );
}
