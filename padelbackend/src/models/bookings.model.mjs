import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const member = new mongoose.Schema({
  name: { type: String, required: true },
  phoneNumber: { type: String, required: true },
});

const bookings = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    phoneNumber: { type: String, required: true },

    // Array of additional members
    members: [member],

    manager: { type: String, required: true },
    court: { type: String, required: true },
    bookingDate: { type: Date, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    hours: { type: Number, required: true },

    rateTier: {
      type: String,
      enum: ["Standard", "Premium", "Peak Hours"],
      required: true,
    },
    ratePerHour: { type: Number, required: true },
    advancePayment: { type: Number, required: true },
    discount: { type: Number, required: true },
    totalAmount: { type: Number, required: true },

    waterQty: { type: Number, required: true },
    coldDrinkHalfLiterQty: { type: Number, required: true },
    coldDrinkOneLiterQty: { type: Number, required: true },
    gatoradeQty: { type: Number, required: true },

    paymentMethod: {
      type: String,
      enum: ["Card", "Cash", "Bank Transfer", "Pending"],
      required: true,
    },
    bookingSource: {
      type: String,
      enum: ["Direct", "Online", "App", "Phone"],
      required: true,
    },

    status: {
      type: String,
      enum: ["confirmed", "canceled", "Pending"],
      default: "confirmed",
      required: true,
    },
    note: { type: String },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Booking = mongoose.model("Booking", bookings);

export default Booking;
