module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'Question',
    {
      question_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      question_set__id: { type: DataTypes.INTEGER, allowNull: false },
      question_text: { type: DataTypes.TEXT, allowNull: false },
      question_type: {
        type: DataTypes.ENUM('multiple_choices', 'true_false'),
        allowNull: false,
        defaultValue: 'multiple_choices',
      },
      difficulty_level: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
      time_limit_sec: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 20 },
      correct_index: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      tableName: 'question',
      timestamps: false,
    }
  );
