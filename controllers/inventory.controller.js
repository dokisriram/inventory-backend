const { Inventory, InventoryItem, Coupon, Product } = require("../models");

exports.createInventory = async (req, res) => {
  try {
    const { items, couponCode } = req.body;

    let total = 0;
    const itemRecords = [];

    for (const item of items) {
      const totalPrice = item.quantity * item.pricePerUnit;
      total += totalPrice;

      itemRecords.push({
        productId: item.productId,
        quantity: item.quantity,
        pricePerUnit: item.pricePerUnit,
        totalPrice,
      });
    }

    let coupon = null;
    let discountAmount = 0;
    if (couponCode) {
      coupon = await Coupon.findOne({ where: { code: couponCode } });
      if (coupon) {
        discountAmount = (total * coupon.discountPercent) / 100;
      }
    }

    const finalAmount = total - discountAmount;

    const inventory = await Inventory.create({
      couponId: coupon?.id || null,
    });

    itemRecords.forEach((i) => (i.inventoryId = inventory.id));

    await InventoryItem.bulkCreate(itemRecords);

    res.json({
      success: true,
      inventoryId: inventory.id,
      totalBeforeDiscount: total,
      discount: discountAmount,
      finalAmount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save inventory" });
  }
};

exports.getInventory = async (req, res) => {
  try {
    const inv = await Inventory.findByPk(req.params.id, {
      include: [
        { model: InventoryItem, include: [{ model: Product }] },
        { model: Coupon },
      ],
    });
    res.json(inv);
  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
};

exports.updateInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const { items, couponCode } = req.body;

    const inventory = await Inventory.findByPk(id);

    let coupon = null;
    if (couponCode) {
      coupon = await Coupon.findOne({ where: { code: couponCode } });
    }
    inventory.couponId = coupon?.id || null;
    await inventory.save();

    await InventoryItem.destroy({ where: { inventoryId: id } });

    const newItems = items.map((item) => ({
      inventoryId: id,
      ...item,
      totalPrice: item.quantity * item.pricePerUnit,
    }));

    await InventoryItem.bulkCreate(newItems);

    res.json({ success: true, message: "Updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Update failed" });
  }
};

exports.getCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.findAll({});
    res.json({ success: true, coupons });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Get coupon failed" });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll({});
    res.json({ success: true, products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Get product failed" });
  }
};
