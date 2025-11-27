const router = require("express").Router();
const controller = require("../controllers/inventory.controller");

router.get("/coupons", controller.getCoupons);
router.get("/products", controller.getProducts);
router.get("/:id", controller.getInventory);
router.post("/", controller.createInventory);
router.put("/:id", controller.updateInventory);


module.exports = router;