'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('session_player', { 
      session_player_id: {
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
        onDelete: 'RESTRICT'
      },
      session_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {model: 'session', key: 'session_id'},
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      nickname: {
        type: Sequelize.STRING,
        allowNull: true,

      },
      score: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      curren_stage: {
        type: Sequelize.STRING,
        allowNull: true
      },
      score_penalty: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      token_expire: {
        type: Sequelize.DATE,
        allowNull: false
      }

    });

    await queryInterface.addConstraint('session_players', {
      fields: ['player_id', 'session_id'],
      type: 'unique',
      name: 'uq_one_seat'


    });
    await queryInterface.addConstraint('session_player_', {
      type: 'unique',
      name: 'uq_player_nickname',
      fields: ['session_id', 'nickname']
      
    })
     
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('session_players');
     
  }
};
