'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable('question_set');
    if (!table.picture) {
      await queryInterface.addColumn('question_set', 'picture', {
        type: Sequelize.STRING(255),
        allowNull: true,
      });
    }
  },

  async down(queryInterface) {
    const table = await queryInterface.describeTable('question_set');
    if (table.picture) {
      await queryInterface.removeColumn('question_set', 'picture');
    }
  },
};
