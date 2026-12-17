'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('answers', { 
      answer_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      player_id:{
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {model: 'users', key: 'user_id'},
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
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
      is_correct: {
        type: Sequelize.BOOLEAN,
        allowNull: false

      },
      answer_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },

    });
     
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('answers');
     
  }
};
