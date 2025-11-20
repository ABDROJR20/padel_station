import Booking from "../models/bookings.model.mjs";

export const createBooking = async (req, res) => {
  try {
    const data = req.body;
    const requiredFields = [
      "customerName",
      "phoneNumber",
      "manager",
      "court",
      "bookingDate",
      "startTime",
      "endTime",
      "rateTier",
      "ratePerHour",
      "advancePayment",
      "discount",
      "totalAmount",
      "waterQty",
      "coldDrinkHalfLiterQty",
      "coldDrinkOneLiterQty",
      "gatoradeQty",
      "paymentMethod",
      "bookingSource",
    ];

    for (const field of requiredFields) {
      if (data[field] === undefined || data[field] === "") {
        return res.status(400).json({ error: `${field} is required` });
      }
    }

    const [startHour, startMinute] = data.startTime.split(":").map(Number);
    const [endHour, endMinute] = data.endTime.split(":").map(Number);
    const hours = endHour + endMinute / 60 - (startHour + startMinute / 60);

    const bookingData = {
      customerName: data.customerName,
      phoneNumber: data.phoneNumber,
      members:
        data.members?.map((m) => ({
          name: m.name,
          phoneNumber: m.phoneNumber,
        })) || [],
      manager: data.manager,
      court: data.court,
      bookingDate: new Date(data.bookingDate),
      startTime: data.startTime,
      endTime: data.endTime,
      hours,
      rateTier: ["Standard", "Premium", "Peak Hours"].includes(data.rateTier)
        ? data.rateTier
        : "Standard",
      ratePerHour: data.ratePerHour,
      advancePayment: data.advancePayment,
      discount: data.discount,
      totalAmount: data.totalAmount,
      waterQty: data.waterQty,
      coldDrinkHalfLiterQty: data.coldDrinkHalfLiterQty,
      coldDrinkOneLiterQty: data.coldDrinkOneLiterQty,
      gatoradeQty: data.gatoradeQty,
      paymentMethod: ["Card", "Cash", "Bank Transfer", "Pending"].includes(
        data.paymentMethod
      )
        ? data.paymentMethod
        : "Pending",
      bookingSource: ["Direct", "Online", "App", "Phone"].includes(
        data.bookingSource
      )
        ? data.bookingSource
        : "Direct",
      status: ["confirmed", "canceled", "Pending"].includes(data.status)
        ? data.status
        : "confirmed",
      note: data.note || "",
    };

    const booking = new Booking(bookingData);
    const savedBooking = await booking.save();

    res.status(201).json(savedBooking);
  } catch (error) {
    console.error("Booking creation error:", error);
    res.status(400).json({ error: error.message });
  }
};
// Get all bookings
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a booking by ID
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a booking by ID
export const updateBooking = async (req, res) => {
  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!updatedBooking)
      return res.status(404).json({ message: "Booking not found" });
    res.status(200).json(updatedBooking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a booking by ID
export const deleteBooking = async (req, res) => {
  try {
    const deletedBooking = await Booking.findByIdAndDelete(req.params.id);
    if (!deletedBooking)
      return res.status(404).json({ message: "Booking not found" });
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
