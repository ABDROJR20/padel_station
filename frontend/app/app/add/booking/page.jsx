"use client";
import React, { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useBookings } from "@/context/BookingsContext";
import { X, Plus } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function AddBookingPage() {
  const { addBooking } = useBookings();
  const router = useRouter();

  const [isGroupBooking, setIsGroupBooking] = useState(false);
  const [groupCustomers, setGroupCustomers] = useState([]);

  const [formData, setFormData] = useState({
    dateBooked: new Date().toISOString().split("T")[0],
    customerName: "",
    phoneNumber: "",
    startTime: "09:00",
    endTime: "10:00",
    court: "Court 1",
    rateTier: "standard",
    ratePerHour: 500,
    advancePayment: 0,
    discount: 0,
    coldDrinkHalfLiterQty: 0,
    coldDrinkOneLiterQty: 0,
    gatoradeQty: 0,
    waterQty: 0,
    paymentMethod: "cash",
    bookingSource: "direct",
    status: "pending",
    manager: "",
    notes: "",
  });

  // Calculate hours between start and end
  function calculateHours(start, end) {
    const [startH, startM] = start.split(":").map(Number);
    const [endH, endM] = end.split(":").map(Number);
    const diff = endH * 60 + endM - (startH * 60 + startM);
    return Math.max(0, diff / 60);
  }

  const hours = calculateHours(formData.startTime, formData.endTime);

  const courtRate = hours * formData.ratePerHour;
  const drinksCost =
    formData.coldDrinkHalfLiterQty * 50 +
    formData.coldDrinkOneLiterQty * 100 +
    formData.gatoradeQty * 120 +
    formData.waterQty * 30;

  const totalAmount = courtRate + drinksCost - formData.discount;
  const remaining = totalAmount - formData.advancePayment;

  const addGroupCustomer = () =>
    setGroupCustomers((prev) => [
      ...prev,
      { id: `${Date.now()}`, name: "", phone: "" },
    ]);

  function removeGroupCustomer(id) {
    setGroupCustomers((prev) => prev.filter((c) => c.id !== id));
  }

  function updateGroupCustomer(id, field, value) {
    setGroupCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  }
  const Api = process.env.NEXT_PUBLIC_API_URL;
  const token = localStorage.getItem("token");
  // Submit
  async function handleSubmit(e) {
    e.preventDefault();
    // Prepare members payload for backend
    const membersPayload = isGroupBooking
      ? groupCustomers.map((c) => ({ name: c.name, phoneNumber: c.phone }))
      : [];

    try {
      const res = await fetch(`${Api}/bookings/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          customerName: formData.customerName,
          phoneNumber: formData.phoneNumber,
          manager: formData.manager,
          court: formData.court,
          bookingDate: formData.dateBooked,
          startTime: formData.startTime,
          endTime: formData.endTime,
          hours: hours, // calculated
          rateTier: formData.rateTier, // Must match enum exactly
          ratePerHour: formData.ratePerHour,
          advancePayment: formData.advancePayment,
          discount: formData.discount,
          totalAmount: totalAmount, // calculated
          waterQty: formData.waterQty,
          coldDrinkHalfLiterQty: formData.coldDrinkHalfLiterQty,
          coldDrinkOneLiterQty: formData.coldDrinkOneLiterQty,
          gatoradeQty: formData.gatoradeQty,
          paymentMethod: formData.paymentMethod, // exact enum
          bookingSource: formData.bookingSource, // exact enum
          status: formData.status, // exact enum
          members: membersPayload,
          note: formData.notes,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Booking added successfully");
        router.push("/bookings"); // redirect to bookings page
      } else {
        toast.error(data.message || "Failed to add booking");
      }
    } catch (err) {
      console.log(err);
      toast.error("Error adding booking");
    }

    if (
      !formData.customerName.trim() ||
      !formData.phoneNumber.trim() ||
      !formData.manager.trim()
    ) {
      toast.error("Please fill in customer name, phone, and manager");
      return;
    }

    if (isGroupBooking) {
      if (groupCustomers.length === 0) {
        toast.error("Please add at least one group member");
        return;
      }
      const valid = groupCustomers.every(
        (c) => c.name.trim() && c.phone.trim()
      );
      if (!valid) {
        toast.error("Please fill name and phone for all group members");
        return;
      }
    }

    addBooking({
      dateBooked: formData.dateBooked,
      customerName: formData.customerName,
      phoneNumber: formData.phoneNumber,
      members: isGroupBooking ? groupCustomers : undefined,
      isGroupBooking,
      startTime: formData.startTime,
      endTime: formData.endTime,
      hours,
      court: formData.court,
      rateTier: formData.rateTier,
      ratePerHour: formData.ratePerHour,
      advancePayment: formData.advancePayment,
      discount: formData.discount,
      coldDrinkHalfLiterQty: formData.coldDrinkHalfLiterQty,
      coldDrinkOneLiterQty: formData.coldDrinkOneLiterQty,
      gatoradeQty: formData.gatoradeQty,
      waterQty: formData.waterQty,
      totalAmount,
      //   remaining,
      paymentMethod: formData.paymentMethod,
      bookingSource: formData.bookingSource,
      status: formData.status,
      manager: formData.manager,
      notes: formData.notes,
    });

    // Reset form
    setFormData({
      dateBooked: new Date().toISOString().split("T")[0],
      customerName: "",
      phoneNumber: "",
      startTime: "09:00",
      endTime: "10:00",
      court: "Court 1",
      rateTier: "standard",
      ratePerHour: 500,
      advancePayment: 0,
      discount: 0,
      coldDrinkHalfLiterQty: 0,
      coldDrinkOneLiterQty: 0,
      gatoradeQty: 0,
      waterQty: 0,
      paymentMethod: "cash",
      bookingSource: "direct",
      status: "pending",
      manager: "",
      notes: "",
    });
    setIsGroupBooking(false);
    setGroupCustomers([]);
    // toast.success("Booking added successfully");
    router.push("/bookings");
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
          Add Booking
        </h2>
        <p className="text-sm text-neutral-500">Create a new booking</p>
      </div>
      <Card className="p-6 rounded-2xl border border-neutral-200 bg-white">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Booking Date */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Booking Date
              </label>
              <Input
                type="date"
                value={formData.dateBooked}
                onChange={(e) =>
                  setFormData({ ...formData, dateBooked: e.target.value })
                }
                required
              />
            </div>

            {/* Customer Name */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Customer Name
              </label>
              <Input
                type="text"
                placeholder="Enter customer name"
                value={formData.customerName}
                onChange={(e) =>
                  setFormData({ ...formData, customerName: e.target.value })
                }
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <Input
                type="tel"
                placeholder="Enter phone number"
                value={formData.phoneNumber}
                onChange={(e) =>
                  setFormData({ ...formData, phoneNumber: e.target.value })
                }
                required
              />
            </div>

            {/* Manager */}
            <div>
              <label className="block text-sm font-medium mb-1">Manager</label>
              <Input
                type="text"
                placeholder="Enter manager name"
                value={formData.manager}
                onChange={(e) =>
                  setFormData({ ...formData, manager: e.target.value })
                }
                required
              />
            </div>

            {/* Court */}
            <div>
              <label className="block text-sm font-medium mb-1">Court</label>
              <select
                value={formData.court}
                onChange={(e) =>
                  setFormData({ ...formData, court: e.target.value })
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
              >
                <option>Court 1</option>
                <option>Court 2</option>
                <option>Court 3</option>
                <option>Court 4</option>
              </select>
            </div>

            {/* Start & End Time */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Start Time
              </label>
              <Input
                type="time"
                value={formData.startTime}
                onChange={(e) =>
                  setFormData({ ...formData, startTime: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">End Time</label>
              <Input
                type="time"
                value={formData.endTime}
                onChange={(e) =>
                  setFormData({ ...formData, endTime: e.target.value })
                }
              />
            </div>

            {/* Hours */}
            <div>
              <label className="block text-sm font-medium mb-1">Hours</label>
              <Input
                type="text"
                value={hours.toFixed(2)}
                disabled
                className="bg-neutral-100"
              />
            </div>

            {/* Rate Tier */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Rate Tier
              </label>
              <select
                value={formData.rateTier}
                onChange={(e) =>
                  setFormData({ ...formData, rateTier: e.target.value })
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
              >
                <option value="standard">Standard</option>
                <option value="peak">Peak Hours</option>
                <option value="premium">Premium</option>
              </select>
            </div>

            {/* Rate per Hour */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Rate/Hour (PKR)
              </label>
              <Input
                type="number"
                value={formData.ratePerHour}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ratePerHour: Number(e.target.value),
                  })
                }
              />
            </div>

            {/* Advance & Discount */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Advance Payment
              </label>
              <Input
                type="number"
                value={formData.advancePayment}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    advancePayment: Number(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Discount</label>
              <Input
                type="number"
                value={formData.discount}
                onChange={(e) =>
                  setFormData({ ...formData, discount: Number(e.target.value) })
                }
              />
            </div>

            {/* Drinks */}
            <div>
              <label className="block text-sm font-medium mb-1">
                330ml Qty
              </label>
              <Input
                type="number"
                min="0"
                value={formData.coldDrinkHalfLiterQty}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    coldDrinkHalfLiterQty: Number(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                1.5ltr Qty
              </label>
              <Input
                type="number"
                min="0"
                value={formData.coldDrinkOneLiterQty}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    coldDrinkOneLiterQty: Number(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Gatorade Qty
              </label>
              <Input
                type="number"
                min="0"
                value={formData.gatoradeQty}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    gatoradeQty: Number(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Water Qty
              </label>
              <Input
                type="number"
                min="0"
                value={formData.waterQty}
                onChange={(e) =>
                  setFormData({ ...formData, waterQty: Number(e.target.value) })
                }
              />
            </div>
          </div>

          {/* Payment, Booking Source, Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Payment Method
              </label>
              <select
                value={formData.paymentMethod}
                onChange={(e) =>
                  setFormData({ ...formData, paymentMethod: e.target.value })
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
              >
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="transfer">Bank Transfer</option>
                <option value="pending">Pending</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Booking Source
              </label>
              <select
                value={formData.bookingSource}
                onChange={(e) =>
                  setFormData({ ...formData, bookingSource: e.target.value })
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
              >
                <option value="direct">Direct</option>
                <option value="online">Online</option>
                <option value="phone">Phone</option>
                <option value="app">App</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <textarea
              placeholder="Add any additional notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white min-h-20"
            />
          </div>

          {/* Group Booking */}
          <div className="border-t border-neutral-200 pt-6">
            <div className="flex items-center gap-2 mb-4">
              <input
                type="checkbox"
                id="groupBooking"
                checked={isGroupBooking}
                onChange={(e) => {
                  setIsGroupBooking(e.target.checked);
                  if (!e.target.checked) setGroupCustomers([]);
                }}
                className="rounded"
              />
              <label
                htmlFor="groupBooking"
                className="text-sm font-medium cursor-pointer"
              >
                Group Booking
              </label>
            </div>

            {isGroupBooking && (
              <div className="space-y-3 bg-neutral-100 p-4 rounded-md">
                <h3 className="font-semibold text-sm">Group Members</h3>
                <p className="text-xs text-neutral-600">
                  Add additional customers in this group booking
                </p>

                {groupCustomers.map((customer) => (
                  <div key={customer.id} className="flex gap-2 items-end">
                    <div className="flex-1">
                      <label className="block text-xs font-medium mb-1">
                        Name
                      </label>
                      <Input
                        type="text"
                        placeholder="Customer name"
                        value={customer.name}
                        onChange={(e) =>
                          updateGroupCustomer(
                            customer.id,
                            "name",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-medium mb-1">
                        Phone
                      </label>
                      <Input
                        type="tel"
                        placeholder="Phone number"
                        value={customer.phone}
                        onChange={(e) =>
                          updateGroupCustomer(
                            customer.id,
                            "phone",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeGroupCustomer(customer.id)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addGroupCustomer}
                  className="w-full gap-2 bg-transparent"
                >
                  <Plus className="w-4 h-4" />
                  Add Group Member
                </Button>
              </div>
            )}
          </div>

          {/* Totals */}
          <div className="bg-neutral-100 p-4 rounded-md space-y-2">
            <div className="flex justify-between">
              <span>Court Rate:</span>
              <span className="font-semibold">
                PKR {courtRate.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Drinks Cost:</span>
              <span className="font-semibold">
                PKR {drinksCost.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t border-neutral-200 pt-2">
              <span>Total:</span>
              <span className="text-primary">
                PKR {totalAmount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span>
                Advance: PKR {formData.advancePayment.toLocaleString()}
              </span>
              <span className="text-red-600">
                Remaining: PKR {remaining.toLocaleString()}
              </span>
            </div>
            {isGroupBooking && (
              <div className="text-xs text-neutral-600 pt-2">
                Group Booking • {groupCustomers.length} additional member
                {groupCustomers.length !== 1 ? "s" : ""}
              </div>
            )}
          </div>

          <Button
            type="submit"
            className="w-full bg-[#7a0a1b] hover:bg-[#6a0817] text-white"
          >
            Add Booking
          </Button>
        </form>
      </Card>
    </AppLayout>
  );
}
