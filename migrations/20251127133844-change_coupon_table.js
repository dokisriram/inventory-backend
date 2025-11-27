"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Remove old columns
    await queryInterface.removeColumn("Coupons", "type");
    await queryInterface.removeColumn("Coupons", "value");
    await queryInterface.removeColumn("Coupons", "expiry");

    // Add new column
    await queryInterface.addColumn("Coupons", "discountPercent", {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn("Coupons", "type", {
      type: Sequelize.ENUM("PERCENT", "AMOUNT"),
      defaultValue: "PERCENT",
    });
    await queryInterface.addColumn("Coupons", "value", {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    });
    await queryInterface.addColumn("Coupons", "expiry", {
      type: Sequelize.DATE,
      allowNull: true,
    });

    // Remove new column
    await queryInterface.removeColumn("Coupons", "discountPercent");
  },
};
