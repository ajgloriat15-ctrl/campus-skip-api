'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('users', [
      {
        school_id: '2099-0010',
        full_name: 'Second Host',
        email: 'host2.beta@campus.test',
        password_hash: '$2b$10$fictitioushashforsecondhost010',
        role: 'host',
        created_at: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', { school_id: '2099-0010' });
  },
};
