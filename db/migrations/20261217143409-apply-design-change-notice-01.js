'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Add missing Design Change Notice 01 columns to users
    await queryInterface.addColumn('users', 'school_id', {
      type: Sequelize.STRING(32),
      allowNull: false,
      unique: true
    });

    await queryInterface.addColumn('users', 'full_name', {
      type: Sequelize.STRING(100),
      allowNull: false
    });

    // 2. Rename player_id to user_id in session_players so UNIQUE(session_id, user_id) matches
    await queryInterface.renameColumn('session_players', 'player_id', 'user_id');
  },

  async down(queryInterface) {
    await queryInterface.renameColumn('session_players', 'user_id', 'player_id');
    await queryInterface.removeColumn('users', 'full_name');
    await queryInterface.removeColumn('users', 'school_id');
  }
};
