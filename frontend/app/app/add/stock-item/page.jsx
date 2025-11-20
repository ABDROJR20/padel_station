"use client";
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useExpenses } from "@/context/ExpensesContext";

export default function AddStockItemPage() {
  const { addExpense } = useExpenses();
  const [formData, setFormData] = useState({
    itemName: "",
    category: "Drinks",
    initialQty: "",
    purchasePrice: "",
    salePrice: "",
    unit: "",
    minStockLevel: "",
    status: "active",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: [
        "initialQty",
        "purchasePrice",
        "salePrice",
        "minStockLevel",
      ].includes(name)
        ? parseFloat(value) || 0
        : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Validate required fields
    if (
      !formData.itemName ||
      !formData.unit ||
      formData.purchasePrice <= 0 ||
      formData.salePrice <= 0
    ) {
      toast.error("Please fill all required fields with valid prices");
      return;
    }

    const API = process.env.NEXT_PUBLIC_API_URL;
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;

    if (!token) {
      toast.error("You are not authenticated");
      return;
    }

    try {
      const res = await fetch(`${API}/stocks/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to add stock item");

      // Add as expense if quantity & purchase price valid
      const totalPurchase = formData.purchasePrice * formData.initialQty;
      if (totalPurchase > 0) {
        addExpense({
          particulars: `Stock: ${formData.itemName}`,
          category: "Supplies",
          amount: totalPurchase,
        });
      }

      toast.success("Stock item added successfully");

      // Reset form
      setFormData({
        itemName: "",
        category: "drinks",
        initialQty: 0,
        purchasePrice: "",
        salePrice: "",
        unit: "",
        minStockLevel: "",
        status: "active",
      });
    } catch (error) {
      console.error("Error adding stock item:", error);
      toast.error(error.message || "Error adding stock item");
    }
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
          Add Stock Item
        </h2>
        <p className="text-sm text-neutral-500">
          Add new item to inventory with purchase and sale prices
        </p>
      </div>
      <Card className="p-6 rounded-2xl border border-neutral-200 bg-white max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Item Name *
            </label>
            <Input
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              placeholder="e.g., 330ml Water Bottle"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
              >
                <option value="Drinks">Drinks</option>
                <option value="Sports Equipment"> Sports Equipment</option>
                <option value="Tools">Tools</option>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
                <option value="Food">Food</option>

                <option value="Snacks">Snacks</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Unit *</label>
              <Input
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                placeholder="e.g., bottle, packet"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Initial Quantity
              </label>
              <Input
                name="initialQty"
                type="number"
                value={formData.initialQty}
                onChange={handleChange}
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Min Stock Level
              </label>
              <Input
                name="minStockLevel"
                type="number"
                value={formData.minStockLevel}
                onChange={handleChange}
                placeholder="5"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Purchase Price (PKR) *
              </label>
              <Input
                name="purchasePrice"
                type="number"
                step="0.01"
                value={formData.purchasePrice}
                onChange={handleChange}
                placeholder="Cost price per unit"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Sale Price (PKR) *
              </label>
              <Input
                name="salePrice"
                type="number"
                step="0.01"
                value={formData.salePrice}
                onChange={handleChange}
                placeholder="Selling price per unit"
                required
              />
            </div>
          </div>

          {formData.purchasePrice > 0 && formData.salePrice > 0 && (
            <div className="p-3 bg-blue-50 rounded-md border border-blue-200">
              <p className="text-sm text-blue-900">
                Profit per unit: PKR{" "}
                {(formData.salePrice - formData.purchasePrice).toFixed(2)}
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
            >
              <option value="In Stock">In Stock</option>
              <option value="Sold Out">Sold Out</option>
            </select>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#7a0a1b] hover:bg-[#6a0817] text-white"
          >
            Add Stock Item
          </Button>
        </form>
      </Card>
    </AppLayout>
  );
}
