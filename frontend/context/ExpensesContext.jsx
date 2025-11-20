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

const ExpensesContext = createContext(null);

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const fetchTimeoutRef = useRef(null);

  function getToken() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
  }

  const fetchExpenses = useCallback(async () => {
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
      const res = await axios.get(`${API_URL}/expenses/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setExpenses(res.data || []);
    } catch (error) {
      console.error("Failed to fetch expenses:", error);
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    // Initial fetch
    fetchExpenses();

    // Refetch when page becomes visible or focused
    const handleVisibilityChange = () => {
      if (!document.hidden && getToken()) {
        // Clear any pending timeout
        if (fetchTimeoutRef.current) {
          clearTimeout(fetchTimeoutRef.current);
        }
        // Debounce the fetch
        fetchTimeoutRef.current = setTimeout(() => {
          fetchExpenses();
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
          fetchExpenses();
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
  }, [fetchExpenses]);

  function addExpense(expense) {
    setExpenses((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        date: new Date().toISOString(),
        ...expense,
      },
    ]);
  }

  function removeExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  const totalAmount = useMemo(
    () => expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0),
    [expenses]
  );

  const value = useMemo(
    () => ({
      expenses,
      addExpense,
      removeExpense,
      totalAmount,
      loading,
      refetch: fetchExpenses,
    }),
    [expenses, totalAmount, loading, fetchExpenses]
  );

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
}

export function useExpenses() {
  const ctx = useContext(ExpensesContext);
  if (!ctx) {
    throw new Error("useExpenses must be used within ExpensesProvider");
  }
  return ctx;
}
