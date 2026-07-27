interface CharacterCounterProps {
  current: number;
  max: number;
}

export function CharacterCounter({ current, max }: CharacterCounterProps) {
  const reachedLimit = current >= max;

  return (
    <span
      className={`character-counter${reachedLimit ? " character-counter-limit" : ""}`}
      aria-live="polite"
    >
      {current} de {max} caracteres
    </span>
  );
}
