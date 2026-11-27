/** Returns a shuffled copy of the array (Fisher–Yates). The input is not modified. */
export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRandomN<T>(arr: readonly T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

/** Picks n random questions and shuffles each one's choices. */
export function pickRandomQuestions<Q extends { choices: readonly unknown[] }>(questions: readonly Q[], n: number): Q[] {
  return pickRandomN(questions, n).map((question) => ({ ...question, choices: shuffle(question.choices) }));
}
