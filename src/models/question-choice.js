module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'QuestionChoice',
    {
      question_choices_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      question_id: { type: DataTypes.INTEGER, allowNull: false },
      choices_index: { type: DataTypes.INTEGER, allowNull: false },
      choices_text: { type: DataTypes.TEXT, allowNull: false },
    },
    {
      tableName: 'question_choices',
      timestamps: false,
    }
  );
