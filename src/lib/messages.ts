const MOTIVATIONAL: string[] = [
  "Crushing it. That's consistency made visible.",
  "Every log is a vote for who you're becoming.",
  "Small wins compound. You just made a deposit.",
  "Day by day — this is how mountains move.",
  "You showed up. That's the whole game.",
  "Progress is quiet but relentless. Just like you.",
  "This is what discipline looks like from the inside.",
  "The hard part is doing it. You did it.",
  "One more link in the chain. Keep going.",
  "Future you is grateful. Present you just delivered.",
]

const STERN: string[] = [
  "Yesterday slipped. Today doesn't have to.",
  "Gaps in the chain are still gaps. Fill this one.",
  "Your future self is watching. Don't disappoint them.",
  "Consistency isn't about perfection — but it does require showing up.",
  "You know what you need to do. Log it.",
  "The streak broke. That's fine. But don't break two in a row.",
  "Missed days don't erase — they remind you what's at stake.",
  "A habit skipped is a habit weakened. Don't let it slide further.",
]

function pick(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)]
}

export const getMotivationalMessage = () => pick(MOTIVATIONAL)
export const getSternMessage = () => pick(STERN)
