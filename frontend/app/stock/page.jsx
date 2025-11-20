"use client";
import React, { useEffect, useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AlertCircle } from "lucide-react";
import { toast } from "sonner";

function StockList({ items, setItems }) {
  const [searchTerm, setSearchTerm] = useState("");
  const Api_URL = process.env.NEXT_PUBLIC_API_URL;
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Fetch items once
  useEffect(() => {
    if (!token) return;

    async function fetchItems() {
      try {
        const res = await fetch(`${Api_URL}/stocks/all`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch items");
        const data = await res.json();
        setItems(data);
      } catch (error) {
        console.error(error);
        toast.error("Error fetching items");
      }
    }
    fetchItems();
  }, [Api_URL, token, setItems]); // <- no onDelete

  const filteredItems = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) =>
      (item.itemName || item.name || "").toLowerCase().includes(term)
    );
  }, [items, searchTerm]);

  const lowStockItems = filteredItems.filter(
    (item) =>
      Number(item.initialQty || 0) <= Number(item.minStockLevel || 0) &&
      item.status === "active"
  );

  const totalValue = filteredItems.reduce(
    (sum, item) =>
      sum + Number(item.initialQty || 0) * Number(item.salePrice || 0),
    0
  );
  const totalCost = filteredItems.reduce(
    (sum, item) =>
      sum + Number(item.initialQty || 0) * Number(item.purchasePrice || 0),
    0
  );

  // Delete handler with API call
  const handleDelete = async (id) => {
    if (!token) return;
    try {
      const res = await fetch(`${Api_URL}/stocks/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete item");
      setItems((prev) => prev.filter((i) => (i._id || i.id) !== id));
      toast.success("Item deleted");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete item");
    }
  };

  return (
    <div className="space-y-4">
      {lowStockItems.length > 0 && (
        <Card className="p-4 rounded-2xl border border-red-200 bg-red-50">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 text-red-600" size={20} />
            <div>
              <p className="font-semibold text-red-900">Low Stock Alert</p>
              <p className="text-sm text-red-800">
                {lowStockItems.length} item(s) below minimum stock level
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="p-5 rounded-xl bg-white border border-neutral-200 shadow-sm">
          <p className="mb-1 text-sm text-neutral-500">Total Items</p>
          <p className="text-2xl font-bold">{filteredItems.length}</p>
        </Card>
        <Card className="p-5 rounded-xl bg-white border border-neutral-200 shadow-sm">
          <p className="mb-1 text-sm text-neutral-500">
            Stock Value (Sale Price)
          </p>
          <p className="text-2xl font-bold">
            PKR {totalValue.toLocaleString()}
          </p>
        </Card>
        <Card className="p-5 rounded-xl bg-white border border-neutral-200 shadow-sm">
          <p className="mb-1 text-sm text-neutral-500">Potential Profit</p>
          <p className="text-2xl font-bold text-green-600">
            PKR {(totalValue - totalCost).toLocaleString()}
          </p>
        </Card>
      </div>

      <Card className="p-4 rounded-2xl bg-white border border-neutral-200">
        <div className="mb-4">
          <Input
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-neutral-100">
              <tr>
                <th className="p-3 text-left">Item Name</th>
                <th className="p-3 text-center">Qty</th>
                <th className="p-3 text-right">Purchase Price</th>
                <th className="p-3 text-right">Sale Price</th>
                <th className="p-3 text-right">Profit/Unit</th>
                <th className="p-3 text-right">Stock Value</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {filteredItems.map((item) => {
                const purchasePrice = Number(item.purchasePrice || 0);
                const salePrice = Number(item.salePrice || 0);
                const profitPerUnit = salePrice - purchasePrice;
                const stockValue = Number(item.initialQty || 0) * salePrice;
                const isLowStock =
                  Number(item.initialQty || 0) <=
                  Number(item.minStockLevel || 0);

                return (
                  <tr
                    key={item._id || item.id}
                    className={`${
                      isLowStock ? "bg-red-50" : "hover:bg-neutral-50"
                    } transition-colors`}
                  >
                    <td className="p-3 font-medium">
                      {item.itemName || item.name}
                    </td>
                    <td
                      className={`p-3 text-center font-semibold ${
                        isLowStock ? "text-red-600" : ""
                      }`}
                    >
                      {item.initialQty} {item.unit}
                    </td>
                    <td className="p-3 text-right">
                      PKR {purchasePrice.toFixed(2)}
                    </td>
                    <td className="p-3 text-right">
                      PKR {salePrice.toFixed(2)}
                    </td>
                    <td className="p-3 text-right">
                      <span
                        className={
                          profitPerUnit > 0
                            ? "font-semibold text-green-600"
                            : "text-red-600"
                        }
                      >
                        PKR {profitPerUnit.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-3 text-right font-semibold">
                      PKR {stockValue.toLocaleString()}
                    </td>
                    <td className="p-3 text-center">
                      <span
                        className={`rounded px-2 py-1 text-xs font-semibold ${
                          item.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-neutral-100 text-neutral-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(item._id || item.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredItems.length === 0 && (
          <p className="py-8 text-center text-neutral-500">No items found</p>
        )}
      </Card>
    </div>
  );
}

export default function StockPage() {
  const [items, setItems] = useState([]);

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Stock Inventory</h1>
        <p className="text-sm text-neutral-500">
          Manage items, quantities, and pricing
        </p>
      </div>
      <StockList items={items} setItems={setItems} />
    </AppLayout>
  );
}
