"use client";
import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import axios from "axios";

const BookingsContext = createContext(null);

export function BookingsProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const fetchTimeoutRef = useRef(null);

  function getToken() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
  }

  const fetchBookings = useCallback(async () => {
    // Wait for token to be available (localStorage might not be ready immediately)
    let token = getToken();
    if (!token) {
      // Retry a few times if token is not available yet
      let retries = 0;
      while (!token && retries < 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        token = getToken();
        retries++;
      }
    }

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/bookings/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookings(res.data || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    // Initial fetch
    fetchBookings();

    // Refetch when page becomes visible or focused
    const handleVisibilityChange = () => {
      if (!document.hidden && getToken()) {
        // Clear any pending timeout
        if (fetchTimeoutRef.current) {
          clearTimeout(fetchTimeoutRef.current);
        }
        // Debounce the fetch
        fetchTimeoutRef.current = setTimeout(() => {
          fetchBookings();
        }, 100);
      }
    };

    const handleFocus = () => {
      if (getToken()) {
        // Clear any pending timeout
        if (fetchTimeoutRef.current) {
          clearTimeout(fetchTimeoutRef.current);
        }
        // Debounce the fetch
        fetchTimeoutRef.current = setTimeout(() => {
          fetchBookings();
        }, 100);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleFocus);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
      if (fetchTimeoutRef.current) {
        clearTimeout(fetchTimeoutRef.current);
      }
    };
  }, [fetchBookings]);

  function addBooking(booking) {
    setBookings((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...booking,
      },
    ]);
  }

  const totalRevenue = useMemo(
    () => bookings.reduce((sum, b) => sum + (Number(b.totalAmount) || 0), 0),
    [bookings]
  );

  const bookingCount = bookings.length;

  const value = useMemo(
    () => ({
      bookings,
      addBooking,
      totalRevenue,
      bookingCount,
      loading,
      refetch: fetchBookings,
    }),
    [bookings, totalRevenue, bookingCount, loading, fetchBookings]
  );

  return (
    <BookingsContext.Provider value={value}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) {
    throw new Error("useBookings must be used within BookingsProvider");
  }
  return ctx;
}
