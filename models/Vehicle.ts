import { Schema, model, models, type InferSchemaType } from "mongoose";

const vehicleSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["Sedan", "SUV", "Crysta", "17 Seater"],
    },
    pricePerKm: {
      type: Number,
      required: true,
      min: 0,
    },
    acAvailable: {
      type: Boolean,
      required: true,
      default: true,
    },
    images: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
    versionKey: false,
  },
);

export type VehicleDocument = InferSchemaType<typeof vehicleSchema>;

const Vehicle = models.Vehicle || model("Vehicle", vehicleSchema);

export default Vehicle;
