"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Inventories", "ProductId", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "products", // the table name (must match in DB)
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Inventories", "ProductId");
  },
};
