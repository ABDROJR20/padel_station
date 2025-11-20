import Stock from "../models/stocks.model.mjs";

// Add a new stock
export const addStock = async (req, res) => {
  try {
    const { itemName, initialQty, purchasePrice, salePrice, category, unit } =
      req.body;
    const userId = req.user.id;

    if (
      !itemName ||
      !initialQty ||
      !purchasePrice ||
      !salePrice ||
      !category ||
      !unit
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newStock = new Stock({
      userId,
      itemName,
      initialQty: Number(initialQty),
      purchasePrice: Number(purchasePrice),
      salePrice: Number(salePrice),
      unit,
      category,
    });

    const savedStock = await newStock.save();
    res.status(201).json(savedStock);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all stocks for logged-in user
export const allStock = async (req, res) => {
  try {
    const userId = req.user.id;
    const stocks = await Stock.find({ userId });
    res.status(200).json(stocks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a stock
export const updateStocks = async (req, res) => {
  try {
    const { stockId } = req.params;
    const {
      itemName,
      initialQty,
      purchasePrice,
      salePrice,
      category,
      unit,
      status,
    } = req.body;

    const updatedStock = await Stock.findByIdAndUpdate(
      stockId,
      {
        itemName,
        initialQty: initialQty !== undefined ? Number(initialQty) : undefined,
        purchasePrice:
          purchasePrice !== undefined ? Number(purchasePrice) : undefined,
        salePrice: salePrice !== undefined ? Number(salePrice) : undefined,
        category,
        unit: unit !== undefined ? String(unit) : undefined,
        status,
      },
      { new: true }
    );

    if (!updatedStock) {
      return res.status(404).json({ message: "Stock not found" });
    }

    res.status(200).json(updatedStock);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a stock
export const deleteStock = async (req, res) => {
  try {
    const { stockId } = req.params;
    const deletedStock = await Stock.findByIdAndDelete(stockId);

    if (!deletedStock) {
      return res.status(404).json({ message: "Stock not found" });
    }

    res.status(200).json({ message: "Stock deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
