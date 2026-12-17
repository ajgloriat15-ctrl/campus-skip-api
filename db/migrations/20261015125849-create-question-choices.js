'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('question_choices', {
      question_choices_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      question_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {model: 'question', key: 'question_id'},
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      choices_index: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      choices_text: {
        type: Sequelize.TEXT,
        allowNull: false
      },

    
    });
     
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('question_choices');
     
  }
};
