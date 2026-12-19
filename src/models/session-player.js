module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'SessionPlayer',
    {
      session_player_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      session_id: { type: DataTypes.INTEGER, allowNull: false },
      nickname: { type: DataTypes.STRING(24), allowNull: false },
      score: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      session_rank: { type: DataTypes.INTEGER, allowNull: true },
      current_stage: { type: DataTypes.STRING, allowNull: true },
      time_penalty_sec: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      token_expires_at: { type: DataTypes.DATE, allowNull: true },
      last_seen_at: { type: DataTypes.DATE, allowNull: true },
    },
    {
      tableName: 'session_players',
      timestamps: true,
      createdAt: 'joined_at',
      updatedAt: false,
    }
  );
