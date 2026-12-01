import { ArrowRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { RatingDisplay } from "@/components/common/RatingDisplay";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { FeaturedGame } from "@/types/game";
import { formatReleaseYear } from "@/utils/format";

const AUTOPLAY_MS = 7000;
const SWIPE_THRESHOLD_PX = 40;

const heroBoxClass =
  "relative h-[370px] overflow-hidden rounded bg-card md:h-[420px] xl:h-[460px] 2xl:h-[540px]";

interface FeaturedCarouselProps {
  games: FeaturedGame[];
  onOpen: (game: FeaturedGame) => void;
}

// Carrossel de destaques: troca sozinho a cada 7 s, pausa com o mouse ou o foco em cima,
// e não troca sozinho para quem prefere menos movimento.
export function FeaturedCarousel({ games, onOpen }: FeaturedCarouselProps) {
  const count = games.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [loaded, setLoaded] = useState(() => new Set([0, 1 % Math.max(count, 1)]));
  const reducedMotion = usePrefersReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (target: number) => {
      const next = (target + count) % count;
      setIndex(next);
      // Carrega a imagem do destaque atual e do próximo, para a troca não piscar.
      setLoaded((current) => new Set(current).add(next).add((next + 1) % count));
    },
    [count],
  );

  const autoplay = count > 1 && !reducedMotion && !userPaused;
  const running = autoplay && !hovered && !focused;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [running, index, go]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Jogos em destaque"
      className={`${heroBoxClass} group text-hero-foreground`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        const end = event.changedTouches[0]?.clientX;
        if (start === null || end === undefined || count < 2) return;
        const distance = end - start;
        if (Math.abs(distance) > SWIPE_THRESHOLD_PX) go(index + (distance < 0 ? 1 : -1));
      }}
    >
      <div aria-live={running ? "off" : "polite"}>
        {games.map((game, position) => (
          <FeaturedSlide
            key={`${game.source}-${game.externalId}`}
            game={game}
            active={position === index}
            label={`${position + 1} de ${count}: ${game.name}`}
            loadImage={loaded.has(position)}
            eager={position === 0}
            onOpen={onOpen}
          />
        ))}
      </div>

      <div className="absolute top-3 right-3 z-10 flex items-center gap-3 md:top-auto md:right-6 md:bottom-5">
        <span className="hidden text-[9px] uppercase opacity-70 md:block">Em alta na IGDB · lançamentos recentes</span>
        {count > 1 && (
          <div className="flex items-center rounded-full bg-scrim/45 px-1 md:bg-transparent md:px-0">
            {games.map((game, position) => (
              <button
                key={`${game.source}-${game.externalId}`}
                type="button"
                onClick={() => go(position)}
                aria-label={`Mostrar destaque ${position + 1} de ${count}: ${game.name}`}
                aria-current={position === index}
                className="group/dot grid size-6 cursor-pointer place-items-center"
              >
                <span
                  className={`block h-1.5 rounded-full bg-hero-foreground transition-all duration-300 ${
                    position === index ? "w-5 opacity-100" : "w-1.5 opacity-45 group-hover/dot:opacity-80"
                  }`}
                />
              </button>
            ))}
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((paused) => !paused)}
                aria-label={userPaused ? "Retomar troca automática dos destaques" : "Pausar troca automática dos destaques"}
                title={userPaused ? "Retomar" : "Pausar"}
                className="ml-1 grid size-6 cursor-pointer place-items-center opacity-70 transition-opacity hover:opacity-100"
              >
                {userPaused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

interface FeaturedSlideProps {
  game: FeaturedGame;
  active: boolean;
  label: string;
  loadImage: boolean;
  eager: boolean;
  onOpen: (game: FeaturedGame) => void;
}

function FeaturedSlide({ game, active, label, loadImage, eager, onOpen }: FeaturedSlideProps) {
  const image = game.heroImageUrl ?? game.coverUrl;
  const mobileImage = game.heroImageMobileUrl ?? image;
  const year = formatReleaseYear(game.releaseDate);
  const credits = [game.developers[0], year].filter(Boolean).join(", ");

  return (
    <div
      role="group"
      aria-roledescription="destaque"
      aria-label={label}
      aria-hidden={!active}
      inert={!active}
      className={`absolute inset-0 transition-opacity duration-700 ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {image && loadImage && (
        <HeroImage src={image} mobileSrc={mobileImage} alt={`Arte de ${game.name}`} eager={eager} />
      )}
      <div className="hero-shade pointer-events-none absolute inset-0" />
      <div className="absolute right-6 bottom-[27px] left-[22px] max-w-[470px] md:bottom-9 md:left-[38px]">
        <p className="flex items-center gap-2 text-[10px] font-semibold uppercase">
          <span aria-hidden className="h-px w-[22px] bg-current" />
          Em destaque
        </p>
        <h2 className="mt-[13px] mb-3 font-editorial text-[35px] leading-[1.15] md:text-[44px]">{game.name}</h2>
        {game.synopsis && (
          <p className="line-clamp-3 max-w-[400px] text-xs leading-[1.7] opacity-85 md:text-[13px] md:leading-[1.8]">
            {game.synopsis}
          </p>
        )}
        <div className="mt-[17px] flex flex-wrap items-center gap-x-[15px] gap-y-3 md:mt-[22px] md:gap-x-6">
          <button
            type="button"
            onClick={() => onOpen(game)}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-sm bg-foreground px-4 text-xs font-medium whitespace-nowrap text-background transition-colors hover:bg-foreground/90"
          >
            Ver detalhes
            <ArrowRight aria-hidden className="size-4" />
          </button>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <RatingDisplay ratings={game.ratings} />
            {credits && <span className="text-xs opacity-60">· {credits}</span>}
          </span>
        </div>
      </div>
    </div>
  );
}

// Quanto do corte o zoom out desfaz: 0 = nada, 1 = arte inteira (com faixas laterais grandes).
// Um valor intermediário mostra mais da arte sem abrir bordas grandes.
const ZOOM_OUT_AMOUNT = 0.45;

interface HeroImageLayout {
  width: number;
  height: number;
  coverScale: number;
  hoverScale: number;
}

// A arte é 16:9 e o destaque é mais largo, então ela fica cortada. A imagem é desenhada inteira e
// ampliada até cobrir o quadro; ao passar o mouse, diminui parte do caminho (zoom out), e as bordas
// se dissolvem no fundo desfocado da própria arte.
interface HeroImageProps {
  src: string;
  mobileSrc: string | null;
  alt: string;
  eager: boolean;
}

function HeroImage({ src, mobileSrc, alt, eager }: HeroImageProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [natural, setNatural] = useState<{ width: number; height: number } | null>(null);
  const [layout, setLayout] = useState<HeroImageLayout | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || !natural) return;
    const update = () => {
      const { clientWidth: boxWidth, clientHeight: boxHeight } = box;
      if (!boxWidth || !boxHeight) return;
      const contain = Math.min(boxWidth / natural.width, boxHeight / natural.height);
      const width = natural.width * contain;
      const height = natural.height * contain;
      const coverScale = Math.max(boxWidth / width, boxHeight / height);
      setLayout({ width, height, coverScale, hoverScale: coverScale - (coverScale - 1) * ZOOM_OUT_AMOUNT });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(box);
    return () => observer.disconnect();
  }, [natural]);

  if (failed) return null;

  const sized = layout
    ? ({
        width: layout.width,
        height: layout.height,
        "--cover-scale": layout.coverScale,
        "--hover-scale": layout.hoverScale,
      } as CSSProperties)
    : undefined;

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden">
      <picture>
        <source media="(min-width: 768px)" srcSet={src} />
        <img
          src={mobileSrc ?? src}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full scale-125 object-cover opacity-60 blur-3xl brightness-75"
        />
      </picture>
      <picture>
        <source media="(min-width: 768px)" srcSet={src} />
        <img
        src={mobileSrc ?? src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        onLoad={(event) =>
          setNatural({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })
        }
        onError={() => setFailed(true)}
        style={sized}
        className={
          layout
            ? "absolute top-1/2 left-1/2 max-w-none -translate-1/2 scale-(--cover-scale) object-cover transition-[scale] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)] group-hover:scale-(--hover-scale)"
            : "absolute inset-0 size-full object-cover"
        }
        />
      </picture>
    </div>
  );
}

export function FeaturedHeroSkeleton() {
  return <div aria-hidden className={`${heroBoxClass} motion-safe:animate-pulse`} />;
}

export function FeaturedHeroUnavailable({ message }: { message: string }) {
  return (
    <div className="flex h-[200px] items-center justify-center rounded border border-dashed px-6 text-center text-xs text-muted-foreground">
      {message}
    </div>
  );
}
