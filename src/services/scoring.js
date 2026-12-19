// Pure scoring function: points = round(base * (1 - elapsed / (2 * limit)))
// Wrong answer or 1 ms late (> limitMs) -> 0 points.
function pointsFor(question, isCorrect, elapsedMs) {
  if (!isCorrect) return 0;

  const base = Number(question.base_points || 1000);
  const limitSec = Number(question.time_limit_sec || 20);
  const limitMs = limitSec * 1000;
  const clampedElapsed = Math.max(0, Number(elapsedMs) || 0);

  if (limitMs <= 0 || clampedElapsed > limitMs) return 0;

  return Math.round(base * (1 - clampedElapsed / (2 * limitMs)));
}

module.exports = { pointsFor };
