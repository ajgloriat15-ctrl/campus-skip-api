module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'QuestionSet',
    {
      question_set_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      title: { type: DataTypes.STRING(80), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      subject: { type: DataTypes.STRING, allowNull: false },
      grase_level: { type: DataTypes.STRING, allowNull: false },
      picture: { type: DataTypes.STRING(255), allowNull: true },
    },
    {
      tableName: 'question_set',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false,
    }
  );
