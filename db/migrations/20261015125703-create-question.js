'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('question', {
      question_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      question_set__id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {model: 'question_set', key: 'question_set_id'},
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      question_text: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      question_type: {
        type: Sequelize.ENUM('multiple_choices', 'true_false'),
        allowNull: false
      },
      difficulty_level: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      time_limit_sec: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 20
      },
      correct_index: {
        type: Sequelize.INTEGER,
        allowNull: false
      }



     });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('question');
     
  }
};
