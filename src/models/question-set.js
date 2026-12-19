module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'QuestionSet',
    {
      question_set_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      title: { type: DataTypes.STRING(150), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      subject: { type: DataTypes.STRING(60), allowNull: true },
      grase_level: { type: DataTypes.STRING(60), allowNull: true },
    },
    {
      tableName: 'question_set',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false,
    }
  );
