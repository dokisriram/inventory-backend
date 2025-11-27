"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("Coupons", [
      {
        code: "SAVE10",
        type: "PERCENT",
        value: 10.0,
        expiry: "2025-12-31",
        createdAt: new Date(),
        updatedAt: new Date(),
        discountPercent: 10
      },
      {
        code: "FLAT100",
        type: "AMOUNT",
        value: 100.0,
        expiry: "2025-06-30",
        createdAt: new Date(),
        updatedAt: new Date(),
        discountPercent: 20
      },
      {
        code: "NEW5",
        type: "PERCENT",
        value: 5.0,
        expiry: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        discountPercent: 20
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Coupons', null, {});
  },
};
