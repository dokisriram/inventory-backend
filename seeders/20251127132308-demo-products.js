"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("Products", [
      {
        name: "Laptop",
        price: 55000.0,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Mouse",
        price: 500.0,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Keyboard",
        price: 1500.0,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Shoes",
        price: 3000.0,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Products', null, {});
  },
};
