module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'GameSession',
    {
      session_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      question_set_id: { type: DataTypes.INTEGER, allowNull: false },
      join_code: { type: DataTypes.CHAR(6), allowNull: false },
      statu: { type: DataTypes.ENUM('waiting', 'playing', 'ended'), allowNull: false, defaultValue: 'waiting' },
      duration_sec: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 360 },
      started_at: { type: DataTypes.DATE, allowNull: true },
      ended_at: { type: DataTypes.DATE, allowNull: true },
    },
    {
      tableName: 'session',
      timestamps: false,
    }
  );
