'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('users', [
      {
        email: 'host.arena@campus.test',
        password_hash: '$2b$10$fictitioushashforhostaccount001',
        role: 'host',
        created_at: new Date()
      },
      {
        email: 'player1.star@campus.test',
        password_hash: '$2b$10$fictitioushashforplayeraccount1',
        role: 'player',
        created_at: new Date()
      },
      {
        email: 'player2.comet@campus.test',
        password_hash: '$2b$10$fictitioushashforplayeraccount2',
        role: 'player',
        created_at: new Date()
      },
      {
        email: 'player3.nova@campus.test',
        password_hash: '$2b$10$fictitioushashforplayeraccount3',
        role: 'player',
        created_at: new Date()
      },
      {
        email: 'player4.early@campus.test',
        password_hash: '$2b$10$fictitioushashforplayeraccount4',
        role: 'player',
        created_at: new Date()
      },
      {
        email: 'lurker.idle@campus.test',
        password_hash: '$2b$10$fictitioushashforidleaccount05',
        role: 'player',
        created_at: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      email: [
        'host.arena@campus.test',
        'player1.star@campus.test',
        'player2.comet@campus.test',
        'player3.nova@campus.test',
        'player4.early@campus.test',
        'lurker.idle@campus.test'
      ]
    });
  }
};


