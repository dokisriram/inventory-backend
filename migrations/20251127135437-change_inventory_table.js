"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Remove old columns
    await queryInterface.removeColumn("Inventories", "quantity");
    await queryInterface.removeColumn("Inventories", "discount");
    await queryInterface.removeColumn("Inventories", "ProductId");

    // Rename CouponId → couponId
    await queryInterface.renameColumn("Inventories", "CouponId", "couponId");

    // Ensure couponId has correct FK constraint
    await queryInterface.changeColumn("Inventories", "couponId", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "Coupons",
        key: "id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
    // Rollback: Add removed columns back
    await queryInterface.addColumn("Inventories", "quantity", {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 1,
    });

    await queryInterface.addColumn("Inventories", "discount", {
      type: Sequelize.DECIMAL(10, 2),
      defaultValue: 0,
    });

    await queryInterface.addColumn("Inventories", "ProductId", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "Products",
        key: "id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });

    // Rename back: couponId → CouponId
    await queryInterface.renameColumn("Inventories", "couponId", "CouponId");
  },
};
