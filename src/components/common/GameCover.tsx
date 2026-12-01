import { useState } from "react";

interface GameCoverProps {
  src: string | null;
  name: string;
}

export function GameCover({ src, name }: GameCoverProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`Capa de ${name} indisponível`}
        className="flex aspect-2/3 w-full items-end rounded-[3px] bg-card p-3 font-editorial text-sm leading-snug text-muted-foreground"
      >
        {name}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`Capa de ${name}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="block aspect-2/3 w-full rounded-[3px] bg-card object-cover"
    />
  );
}
