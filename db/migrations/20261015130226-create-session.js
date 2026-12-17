'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('session', {
      session_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,

      },
      question_set_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {model: 'question_set', key: 'question_set_id'},
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'

      },
      join_code: {
        type: Sequelize.STRING(20),
        allowNull: false
      },
      statu: {
        type: Sequelize.ENUM('waiting', 'playing', 'ended'),
        allowNull: false,
        defaultValue: 'waiting'
      },
      duration_sec: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 360
      },
      started_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      ended_at: {
        type: Sequelize.DATE,
        allowNull: true

      },


    });
     
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('session');
     
  }
};
