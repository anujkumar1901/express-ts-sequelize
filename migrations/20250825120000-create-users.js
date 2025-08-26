'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: {
        type: Sequelize.DataTypes.UUID,
        defaultValue: Sequelize.DataTypes.UUIDV4,
        primaryKey: true
      },
      name: { type: Sequelize.DataTypes.STRING, allowNull: false },
      email: { type: Sequelize.DataTypes.STRING, allowNull: false, unique: true },
      phone: { type: Sequelize.DataTypes.STRING, allowNull: true },
      password: { type: Sequelize.DataTypes.STRING, allowNull: false },
      createdAt: { type: Sequelize.DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updatedAt: { type: Sequelize.DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Users');
  }
};
