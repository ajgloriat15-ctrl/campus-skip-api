'use strict';

module.exports = {
  async up(queryInterface) {
    const db = queryInterface.sequelize;

    const [hosts] = await db.query(
      "SELECT user_id FROM users WHERE email = 'host.arena@campus.test'"
    );
    const hostId = hosts[0].user_id;

    await queryInterface.bulkInsert('question_set', [
      {
        user_id: hostId,
        title: 'Library Orientation Basics',
        description: 'Fictitious practice quiz for Campus Skip',
        subject: 'General Orientation',
        grase_level: 'College',
        created_at: new Date()
      }
    ]);

    const [sets] = await db.query(
      "SELECT question_set_id FROM question_set WHERE title = 'Library Orientation Basics'"
    );
    const setId = sets[0].question_set_id;

    await queryInterface.bulkInsert('question', [
      {
        question_set__id: setId,
        question_text: 'Where do you borrow reserved textbooks?',
        question_type: 'multiple_choices',
        difficulty_level: 1,
        time_limit_sec: 20,
        correct_index: 1
      },
      {
        question_set__id: setId,
        question_text: 'Quiet study zones require silent devices.',
        question_type: 'true_false',
        difficulty_level: 1,
        time_limit_sec: 15,
        correct_index: 0
      }
    ]);

    const [questions] = await db.query(
      "SELECT question_id, question_text FROM question WHERE question_set__id = " + setId
    );
    const q1 = questions.find((q) => q.question_text.startsWith('Where do you'));
    const q2 = questions.find((q) => q.question_text.startsWith('Quiet study'));

    await queryInterface.bulkInsert('question_choices', [
      { question_id: q1.question_id, choices_index: 0, choices_text: 'Cafeteria Desk' },
      { question_id: q1.question_id, choices_index: 1, choices_text: 'Circulation Counter' },
      { question_id: q2.question_id, choices_index: 0, choices_text: 'True' },
      { question_id: q2.question_id, choices_index: 1, choices_text: 'False' }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('question_set', {
      title: 'Library Orientation Basics'
    });
  }
};
