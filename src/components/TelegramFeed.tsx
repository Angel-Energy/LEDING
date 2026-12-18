import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, ChevronDown, ChevronUp, Eye, Loader2 } from "lucide-react";
import { channelInfo, links } from "../data/content";
import { telegramFallbackPosts } from "../data/telegramFallback";
import {
  loadFeedPage,
  loadOlderPosts,
  readCache,
  writeCache,
  type ChannelMeta,
  type TelegramPost,
} from "../lib/telegram";
import { Reveal } from "./Reveal";

const FRESH_COUNT = 3;
// Архив раскрывается порциями: при полном снапшоте канала (100+ постов)
// мелкими порциями листать долго, поэтому показываем по 12 за раз.
const OLDER_BATCH = 12;

export function TelegramFeed() {
  const [posts, setPosts] = useState<TelegramPost[]>([]);
  const [meta, setMeta] = useState<ChannelMeta>({});
  const [before, setBefore] = useState("");
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [olderShown, setOlderShown] = useState(0);
  const idsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const load = async () => {
      // 1. Кэш — мгновенный первый рендер
      const cached = readCache();
      if (cached?.posts.length) {
        idsRef.current = new Set(cached.posts.map((p) => p.id));
        setPosts(cached.posts);
        setMeta(cached.meta ?? {});
        setBefore(cached.before);
        setLive(cached.live);
        setLoading(false);
      }

      // 2. Свежая страница
      const { page, live: isLive } = await loadFeedPage();
      if (page.posts.length > 0) {
        idsRef.current = new Set(page.posts.map((p) => p.id));
        setPosts(page.posts);
        setMeta(page.meta);
        setBefore(page.before);
        setLive(isLive);
        setOlderShown(0);
        writeCache({ posts: page.posts, before: page.before, meta: page.meta, live: isLive });
      } else if (!cached?.posts.length) {
        setPosts(telegramFallbackPosts);
        setLive(false);
      }
      setLoading(false);
    };
    load();
  }, []);

  /** Догрузка архива из канала (?before=) — только когда локальные посты показаны все */
  const loadRemoteOlder = async () => {
    if (loadingMore || !before || !live) return;

    setLoadingMore(true);
    const { page } = await loadOlderPosts(before, idsRef.current);
    if (page.posts.length > 0) {
      page.posts.forEach((p) => idsRef.current.add(p.id));
      setPosts((prev) => {
        const next = [...prev, ...page.posts];
        writeCache({ posts: next, before: page.before, meta, live });
        return next;
      });
      setBefore(page.before);
    } else if (page.before && page.before !== before) {
      // страница пришла, но все посты уже известны — идём глубже по курсору
      setBefore(page.before);
    } else {
      setBefore(""); // архив исчерпан
    }
    setLoadingMore(false);
  };

  /* Хронология как в чате: posts отсортированы новые→старые.
     Свежие FRESH_COUNT показываем слева→направо от старого к новому,
     самый последний — справа с бейджем New. Более старые раскрываются
     кнопкой сверху порциями по OLDER_BATCH. */
  const fresh = posts.slice(0, FRESH_COUNT).reverse();
  const olderTotal = Math.max(0, posts.length - FRESH_COUNT);
  const older = posts.slice(FRESH_COUNT, FRESH_COUNT + olderShown).reverse();
  const hasHiddenOlder = olderShown < olderTotal;
  const canLoadRemote = !hasHiddenOlder && live && Boolean(before);

  const showMore = () => {
    if (hasHiddenOlder) {
      setOlderShown((n) => Math.min(n + OLDER_BATCH, olderTotal));
    } else {
      loadRemoteOlder();
    }
  };

  const name = meta.name || channelInfo.name;
  const avatar = meta.avatar || channelInfo.avatar;

  return (
    <section id="telegram" className="section-space relative overflow-hidden border-t border-line bg-void">
      <div className="page-shell">
        <Reveal className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="hairline w-14" />
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">телеграм-канал</p>
            </div>
            <h2 className="font-display text-[clamp(1.65rem,8vw,2.25rem)] font-medium uppercase leading-[1.18] text-silver sm:text-4xl lg:text-5xl">
              Посты
              <br />
              <span className="font-serif normal-case italic tracking-normal text-mist">прямо из канала</span>
            </h2>
          </div>
          <p className="max-w-[34ch] text-[13.5px] leading-relaxed text-smoke">
            Лента подтягивается с {channelInfo.handle} вместе с фото, видео и датами — здесь то же, что в Telegram.
          </p>
        </Reveal>

        {loading ? (
          <div className="mx-auto max-w-[960px]">
            <FeedSkeleton />
          </div>
        ) : (
          <div className="mx-auto max-w-[960px]">
            <ChannelHeader name={name} avatar={avatar} />

            {/* Архив: раскрывается над свежими постами */}
            <AnimatePresence initial={false}>
              {older.length > 0 && (
                <motion.div
                  key="older-posts"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mb-5 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {older.map((post, index) => (
                      <PostBubble key={post.id} post={post} index={index} name={name} avatar={avatar} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Единая кнопка архива: идёт вместе с постами — её видно
                и при свёрнутом, и при раскрытом архиве, и она всегда
                позволяет свернуть открытые посты. */}
            {(hasHiddenOlder || canLoadRemote || older.length > 0) && (
              <div className="mb-6 flex justify-center">
                {older.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setOlderShown(0)}
                    className="btn-ghost px-8 py-3.5"
                  >
                    Скрыть предыдущие посты
                    <ChevronDown size={14} strokeWidth={2.2} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={showMore}
                    disabled={loadingMore}
                    className="btn-ghost px-8 py-3.5 disabled:opacity-60"
                  >
                    {loadingMore ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Загружаем архив
                      </>
                    ) : (
                      <>
                        {hasHiddenOlder ? "Показать предыдущие посты" : "Показать старше"}
                        <ChevronUp size={14} strokeWidth={2.2} />
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            {/* Свежие посты: слева старше, справа новее */}
            <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {fresh.map((post, index) => (
                <PostBubble
                  key={post.id}
                  post={post}
                  index={index}
                  name={name}
                  avatar={avatar}
                  isNew={index === fresh.length - 1}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- шапка канала ---------- */

function ChannelHeader({
  name,
  avatar,
}: {
  name: string;
  avatar: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3 rounded-[18px] border border-line bg-panel p-3 shadow-[0_10px_30px_-24px_rgba(33,31,26,0.5)] sm:gap-4 sm:p-4">
      <img
        src={avatar}
        alt={name}
        onError={(e) => {
          e.currentTarget.src = channelInfo.avatar;
        }}
        className="h-11 w-11 shrink-0 rounded-full object-cover sm:h-14 sm:w-14"
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-bold text-silver sm:text-[16px]">{name}</p>
        <p className="mt-0.5 truncate text-[12px] text-smoke sm:text-[12.5px]">{channelInfo.handle}</p>
      </div>

      <a
        href={links.channel}
        target="_blank"
        rel="noreferrer"
        className="shrink-0 rounded-full bg-accent px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-cream transition-all hover:bg-accent-deep sm:px-5 sm:py-2.5 sm:text-[10px] sm:tracking-[0.16em]"
      >
        Подписаться
      </a>
    </div>
  );
}

/* ---------- пост ---------- */

function PostBubble({
  post,
  index,
  name,
  avatar,
  isNew,
}: {
  post: TelegramPost;
  index: number;
  name: string;
  avatar: string;
  isNew?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: Math.min(index, 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full min-w-0 flex-col rounded-[18px] border border-line bg-panel px-3.5 pb-2.5 pt-3 shadow-[0_10px_30px_-26px_rgba(33,31,26,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-30px_rgba(33,31,26,0.55)] sm:px-4 sm:pb-3"
    >
      {isNew && (
        <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-md bg-ink px-2 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cream">
          New
        </span>
      )}

      {/* весь пост кликабелен */}
      <a
        href={post.link}
        target="_blank"
        rel="noreferrer"
        className="absolute inset-0 z-10 rounded-[18px]"
        aria-label="Открыть пост в Telegram"
      />

      <header className="flex min-w-0 items-center gap-2.5">
        <img
          src={avatar}
          alt=""
          onError={(e) => {
            e.currentTarget.src = channelInfo.avatar;
          }}
          className="h-8 w-8 shrink-0 rounded-full object-cover"
        />
        <p className="flex min-w-0 items-center gap-1.5 truncate text-[14px] font-bold text-accent">
          <span className="truncate">{name}</span>
          <BadgeCheck size={13} className="shrink-0" />
        </p>
        {post.date && <time className="ml-auto shrink-0 text-[12px] text-ash">{formatTime(post.date)}</time>}
      </header>

      {post.video && <VideoBlock video={post.video} />}

      {post.images.length > 0 && <MediaGrid images={post.images} />}

      {post.text && (
        <p className="mt-2.5 whitespace-pre-line break-words text-[15px] leading-[1.45] text-silver [overflow-wrap:anywhere]">{post.text}</p>
      )}

      <footer className="mt-auto flex min-w-0 items-center justify-end gap-3 pt-2 text-[12px] text-ash">
        {post.views && (
          <span className="flex items-center gap-1.5">
            <Eye size={14} />
            {post.views}
          </span>
        )}
        <span className="flex items-center gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Открыть в Telegram
          <ArrowUpRight size={13} />
        </span>
      </footer>
    </motion.article>
  );
}

/** Фото: одиночное — широко, альбом — сеткой, как в Telegram */
function MediaGrid({ images }: { images: string[] }) {
  if (images.length === 1) {
    return (
      <div className="mt-3 overflow-hidden rounded-[14px] bg-steel/15">
        <img
          src={images[0]}
          alt=""
          loading="lazy"
          decoding="async"
          className="max-h-[300px] w-full bg-steel/10 object-contain transition-transform duration-[1.2s] ease-out group-hover:scale-[1.02] sm:max-h-[380px] lg:max-h-[440px]"
        />
      </div>
    );
  }

  return (
    <div className="mt-3 grid grid-cols-2 gap-1 overflow-hidden rounded-[14px]">
      {images.slice(0, 4).map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-square w-full bg-steel/15 object-cover"
        />
      ))}
    </div>
  );
}

function VideoBlock({ video }: { video: NonNullable<TelegramPost["video"]> }) {
  return (
    <div className="relative mt-3 overflow-hidden rounded-[14px] bg-ink/90">
      <video
        src={video.src}
        poster={video.poster}
        muted
        playsInline
        preload="metadata"
        controls
        className="block max-h-[300px] w-full bg-black object-contain sm:max-h-[380px] lg:max-h-[440px]"
      />
    </div>
  );
}

/** Скелетон ленты на время загрузки */
function FeedSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3.5 rounded-[18px] border border-line bg-panel p-4">
        <div className="h-12 w-12 animate-pulse rounded-full bg-steel/40" />
        <div className="space-y-2">
          <div className="h-3 w-40 animate-pulse rounded-full bg-steel/40" />
          <div className="h-2.5 w-24 animate-pulse rounded-full bg-steel/30" />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-pulse rounded-[18px] border border-line bg-panel p-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-steel/40" />
              <div className="h-3 w-28 rounded-full bg-steel/40" />
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-3 w-full rounded-full bg-steel/30" />
              <div className="h-3 w-[85%] rounded-full bg-steel/30" />
              <div className="h-3 w-[60%] rounded-full bg-steel/30" />
            </div>
          </div>
        ))}
      </div>
      <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ash">
        <Loader2 size={13} className="animate-spin" />
        загружаем ленту
      </p>
    </div>
  );
}

/* ---------- форматирование времени ---------- */

/** Время в шапке: сегодня — «14:32», иначе — «16 нояб. в 14:32» */
function formatTime(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";

  const time = d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  if (sameDay(d, new Date())) return time;

  const date = d.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: d.getFullYear() === new Date().getFullYear() ? "short" : "long",
  });
  return `${date} в ${time}`;
}

function sameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
