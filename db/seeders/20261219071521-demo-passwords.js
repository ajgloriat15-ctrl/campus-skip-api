'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const hash = await bcrypt.hash('DemoPass123', 10);

    await queryInterface.sequelize.query(
      "UPDATE users SET password_hash = :hash WHERE password_hash IS NULL OR password_hash LIKE '$2b$10$fictitioushash%'",
      { replacements: { hash } }
    );

    const [existing] = await queryInterface.sequelize.query(
      "SELECT user_id FROM users WHERE school_id = '2099-0099'"
    );
    if (existing.length === 0) {
      await queryInterface.bulkInsert('users', [
        {
          school_id: '2099-0099',
          full_name: 'System Admin',
          email: 'admin.system@campus.test',
          password_hash: hash,
          role: 'ADMIN',
          created_at: new Date(),
        },
      ]);
    }
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', { school_id: '2099-0099' });
    await queryInterface.sequelize.query('UPDATE users SET password_hash = NULL');
  },
};
