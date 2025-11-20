"use client";
import React, { useEffect, useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

function BookingList({ bookings, onDelete }) {
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredBookings = useMemo(() => {
    return filterStatus === "all"
      ? bookings
      : bookings.filter((b) => b.status === filterStatus);
  }, [bookings, filterStatus]);

  function getStatusColor(status) {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-neutral-100 text-neutral-800";
    }
  }

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {["all", "pending", "confirmed", "completed", "cancelled"].map(
            (status) => {
              const isActive = filterStatus === status;
              return (
                <Button
                  key={status} // ✅ Already unique, no change needed
                  onClick={() => setFilterStatus(status)}
                  variant="secondary"
                  size="sm"
                  className={`whitespace-nowrap capitalize rounded-full px-4 ${
                    isActive
                      ? "bg-[oklch(0.4_0.15_14.3)] text-white border-transparent"
                      : "bg-white text-neutral-700 border border-neutral-200"
                  }`}
                >
                  {status}
                </Button>
              );
            }
          )}
        </div>
      </Card>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-neutral-100">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">Date</th>
              <th className="px-3 py-2 text-left font-semibold">Customer</th>
              <th className="px-3 py-2 text-left font-semibold">Court</th>
              <th className="px-3 py-2 text-left font-semibold">Time</th>
              <th className="px-3 py-2 text-right font-semibold">Total</th>
              <th className="px-3 py-2 text-right font-semibold">Remaining</th>
              <th className="px-3 py-2 text-center font-semibold">Status</th>
              <th className="px-3 py-2 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filteredBookings.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-3 py-8 text-center text-neutral-500"
                >
                  No bookings found
                </td>
              </tr>
            ) : (
              filteredBookings.map((booking) => (
                <tr
                  key={booking._id || booking.id} // ✅ Changed from booking.id to booking._id || booking.id to ensure uniqueness
                  className="transition-colors hover:bg-neutral-50"
                >
                  <td className="px-3 py-3 text-xs md:text-sm">
                    {booking.bookingDate
                      ? new Date(booking.bookingDate).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td className="px-3 py-3 text-xs md:text-sm">
                    <div>{booking.customerName}</div>
                    <div className="text-xs text-neutral-500">
                      {booking.phoneNumber}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-xs md:text-sm font-medium">
                    {booking.court}
                  </td>
                  <td className="px-3 py-3 text-xs md:text-sm">
                    {booking.startTime} - {booking.endTime}
                    <div className="text-xs text-neutral-500">
                      {Number(booking.hours || 0).toFixed(1)}h
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right text-xs md:text-sm font-semibold">
                    PKR {Number(booking.totalAmount || 0).toLocaleString()}
                  </td>
                  <td
                    className={`px-3 py-3 text-right text-xs md:text-sm font-semibold ${
                      Number(booking.totalAmount || 0) -
                        Number(booking.advancePayment || 0) >
                      0
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    PKR{" "}
                    {(
                      Number(booking.totalAmount || 0) -
                      Number(booking.advancePayment || 0)
                    ).toLocaleString()}
                  </td>

                  <td className="px-3 py-3 text-center">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${getStatusColor(
                        booking.status
                      )}`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <Button
                      onClick={() => onDelete(booking._id || booking.id)}
                      variant="secondary"
                      size="sm"
                      className="text-red-600 hover:bg-red-600 hover:text-white"
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {filteredBookings.length > 0 && (
        <Card className="bg-neutral-100 p-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <p className="text-xs text-neutral-500">Total Bookings</p>
              <p className="text-lg font-bold">{filteredBookings.length}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Total Revenue</p>
              <p className="text-lg font-bold">
                PKR{" "}
                {filteredBookings
                  .reduce((sum, b) => sum + Number(b.totalAmount || 0), 0)
                  .toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Collected</p>
              <p className="text-lg font-bold text-green-600">
                PKR{" "}
                {filteredBookings
                  .reduce((sum, b) => sum + Number(b.advancePayment || 0), 0)
                  .toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Pending</p>
              <p className="text-lg font-bold text-red-600">
                PKR{" "}
                {filteredBookings
                  .reduce(
                    (sum, b) =>
                      sum +
                      (Number(b.totalAmount || 0) -
                        Number(b.advancePayment || 0)),
                    0
                  )
                  .toLocaleString()}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  let token = "";
  useEffect(() => {
    token = localStorage.getItem("token");
    // console.log("toekn:", token);
  }, [token]);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const res = await fetch(`${API_URL}/bookings/all`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (res.ok) {
          setBookings(data);
        } else {
          toast.error(data.message || "Failed to fetch bookings");
        }
      } catch (err) {
        console.log(err);
        toast.error("Error fetching bookings");
      }
    }
    fetchBookings();
  }, [API_URL, token]);

  async function handleDelete(id) {
    try {
      const res = await fetch(`${API_URL}/bookings/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to delete booking");
      }

      setBookings((prevBookings) =>
        prevBookings.filter((b) => b._id !== id && b.id !== id)
      );

      toast.success("Booking deleted");
    } catch (err) {
      console.log("Delete booking error:", err);
      toast.error(err.message || "Error deleting booking");
    }
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Bookings</h1>
        <p className="text-sm text-neutral-500">
          View and manage court bookings
        </p>
      </div>
      <BookingList bookings={bookings} onDelete={handleDelete} />
    </AppLayout>
  );
}
