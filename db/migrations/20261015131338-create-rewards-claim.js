'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('reward_claim', { 
      reward_claim_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      player_id: {
        type:Sequelize.INTEGER,
        allowNull: false,
        references: {model: 'users', key: 'user_id'},
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      target_player_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {model: 'users', key: 'user_id'},
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'

      },
      stage: {
        type: Sequelize.STRING,
        allowNull: false
      },
      box_index: {
        type: Sequelize.STRING,
        allowNull: false
      },
      points_rewarded: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      claimed_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
      
    });
     
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('reward_claim');
     
  }
};
