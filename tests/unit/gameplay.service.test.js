jest.mock('../../src/services/session.service');
jest.mock('../../src/repositories/question.repository');
jest.mock('../../src/repositories/player.repository');
jest.mock('../../src/repositories/answer.repository');

const sessionService = require('../../src/services/session.service');
const questionRepository = require('../../src/repositories/question.repository');
const playerRepository = require('../../src/repositories/player.repository');
const answerRepository = require('../../src/repositories/answer.repository');
const gameplayService = require('../../src/services/gameplay.service');

beforeEach(() => {
  jest.clearAllMocks();
});

test('submitAnswer refuses when player is not seated and never records an answer', async () => {
  sessionService.findOrFail.mockResolvedValue({
    session_id: 10,
    join_code: '654321',
    statu: 'playing',
    question_set_id: 1,
    current_position: 1,
  });
  playerRepository.findSeat.mockResolvedValue(null);

  await expect(
    gameplayService.submitAnswer('654321', { question_id: 1, choice_id: 1 }, { user_id: 99 })
  ).rejects.toMatchObject({ status: 403 });

  expect(answerRepository.recordAndScore).not.toHaveBeenCalled();
});

test('submitAnswer refuses when game is not playing', async () => {
  sessionService.findOrFail.mockResolvedValue({
    session_id: 10,
    join_code: '654321',
    statu: 'waiting',
  });

  await expect(
    gameplayService.submitAnswer('654321', { question_id: 1, choice_id: 1 }, { user_id: 2 })
  ).rejects.toMatchObject({ status: 409, code: 'SESSION_NOT_RUNNING' });

  expect(answerRepository.recordAndScore).not.toHaveBeenCalled();
});
