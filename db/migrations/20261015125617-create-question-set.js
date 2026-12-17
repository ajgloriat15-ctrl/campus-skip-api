'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('question_set', { 
      question_set_id: {
        allownull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER

      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {model: 'users', key: 'user_id'},
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      title: {
        type: Sequelize.STRING(80),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull:true
      },
      subject: {
        type: Sequelize.STRING,
        allowNull: false
      },
      grase_level: {
        type: Sequelize.STRING,
        allowNull: false
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }

    });
     
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('question_set');
     
  }
};
