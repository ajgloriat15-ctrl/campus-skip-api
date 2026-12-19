const { Sequelize, DataTypes } = require('sequelize');
const env = require('../config/env');
const dbConfig = require('../config/database')[env.nodeEnv];

const sequelize = env.db.url
  ? new Sequelize(env.db.url, dbConfig)
  : new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, dbConfig);


const User = require('./user')(sequelize, DataTypes);
const QuestionSet = require('./question-set')(sequelize, DataTypes);
const Question = require('./question')(sequelize, DataTypes);
const QuestionChoice = require('./question-choice')(sequelize, DataTypes);
const GameSession = require('./session')(sequelize, DataTypes);
const SessionPlayer = require('./session-player')(sequelize, DataTypes);
const Answer = require('./answer')(sequelize, DataTypes);

// Associations
User.hasMany(QuestionSet, { foreignKey: 'user_id' });
QuestionSet.belongsTo(User, { foreignKey: 'user_id', as: 'host' });

QuestionSet.hasMany(Question, { foreignKey: 'question_set__id', as: 'questions' });
Question.belongsTo(QuestionSet, { foreignKey: 'question_set__id', as: 'questionSet' });

Question.hasMany(QuestionChoice, { foreignKey: 'question_id', as: 'choices' });
QuestionChoice.belongsTo(Question, { foreignKey: 'question_id', as: 'question' });

QuestionSet.hasMany(GameSession, { foreignKey: 'question_set_id' });
GameSession.belongsTo(QuestionSet, { foreignKey: 'question_set_id', as: 'questionSet' });

GameSession.hasMany(SessionPlayer, { foreignKey: 'session_id', as: 'players' });
SessionPlayer.belongsTo(GameSession, { foreignKey: 'session_id' });

User.hasMany(SessionPlayer, { foreignKey: 'user_id' });
SessionPlayer.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

GameSession.hasMany(Answer, { foreignKey: 'session_id', as: 'answers' });
Answer.belongsTo(GameSession, { foreignKey: 'session_id' });

module.exports = {
  sequelize,
  Sequelize,
  DataTypes,
  User,
  QuestionSet,
  Question,
  QuestionChoice,
  GameSession,
  SessionPlayer,
  Answer,
};
