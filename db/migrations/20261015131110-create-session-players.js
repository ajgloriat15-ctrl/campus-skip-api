'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('session_players', {
      session_player_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      player_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'user_id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      session_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'session', key: 'session_id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      nickname: {
        type: Sequelize.STRING(24),
        allowNull: false
      },
      score: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      session_rank: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      current_stage: {
        type: Sequelize.STRING,
        allowNull: true
      },
      time_penalty_sec: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      token_expires_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      joined_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('now')
      },
      last_seen_at: {
        type: Sequelize.DATE,
        allowNull: true
      }
    });

    await queryInterface.addConstraint('session_players', {
      type: 'unique',
      name: 'uq_one_seat',
      fields: ['session_id', 'player_id']
    });

    await queryInterface.addConstraint('session_players', {
      type: 'unique',
      name: 'uq_player_nickname',
      fields: ['session_id', 'nickname']
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('session_players');
  }
};
