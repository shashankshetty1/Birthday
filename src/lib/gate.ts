
// Password: Ankhi

const PASSWORD = 'ankhi'

export function isCorrectGuess(guess: string): boolean {
  return guess.trim().toLowerCase() === PASSWORD
}
