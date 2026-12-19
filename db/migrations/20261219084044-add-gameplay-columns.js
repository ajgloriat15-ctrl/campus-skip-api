'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const sessionCols = await queryInterface.describeTable('session');
    if (!sessionCols.current_position) {
      await queryInterface.addColumn('session', 'current_position', {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      });
    }
    if (!sessionCols.question_started_at) {
      await queryInterface.addColumn('session', 'question_started_at', {
        type: Sequelize.DATE,
        allowNull: true,
      });
    }

    const answerCols = await queryInterface.describeTable('answers');
    if (!answerCols.session_id) {
      await queryInterface.addColumn('answers', 'session_id', {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'session', key: 'session_id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      });
    }
    if (!answerCols.points_awarded) {
      await queryInterface.addColumn('answers', 'points_awarded', {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      });
    }

    await queryInterface.addConstraint('answers', {
      type: 'unique',
      name: 'uq_one_answer_per_question',
      fields: ['session_id', 'player_id', 'question_id'],
    });
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint('answers', 'uq_one_answer_per_question');
    const answerCols = await queryInterface.describeTable('answers');
    if (answerCols.points_awarded) await queryInterface.removeColumn('answers', 'points_awarded');
    if (answerCols.session_id) await queryInterface.removeColumn('answers', 'session_id');

    const sessionCols = await queryInterface.describeTable('session');
    if (sessionCols.question_started_at) await queryInterface.removeColumn('session', 'question_started_at');
    if (sessionCols.current_position) await queryInterface.removeColumn('session', 'current_position');
  },
};
