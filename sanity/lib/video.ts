export type VideoEmbed = {
  provider: "youtube" | "vimeo";
  id: string;
};

export type YouTubeVideo = {
  provider: "youtube";
  id: string;
};

const YOUTUBE_ID = /^[A-Za-z0-9_-]{6,20}$/;

function hostName(url: URL) {
  return url.hostname.replace(/^www\./, "").toLowerCase();
}

function youtubeIdFromUrl(url: URL): string | null {
  const host = hostName(url);

  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id && YOUTUBE_ID.test(id) ? id : null;
  }

  if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    const parts = url.pathname.split("/").filter(Boolean);
    const watchId = url.searchParams.get("v");
    if (parts[0] === "watch" && watchId && YOUTUBE_ID.test(watchId)) {
      return watchId;
    }
    if (
      (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") &&
      parts[1] &&
      YOUTUBE_ID.test(parts[1])
    ) {
      return parts[1];
    }
  }

  return null;
}

export function parseYouTubeUrl(
  input: string | null | undefined,
): YouTubeVideo | null {
  if (!input) return null;

  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }

  const id = youtubeIdFromUrl(url);
  return id ? { provider: "youtube", id } : null;
}

export function parseVideoUrl(input: string | null | undefined): VideoEmbed | null {
  const youtube = parseYouTubeUrl(input);
  if (youtube) return youtube;
  if (!input) return null;

  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }

  const host = hostName(url);
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = url.pathname
      .split("/")
      .filter(Boolean)
      .find((part) => /^\d+$/.test(part));
    return id ? { provider: "vimeo", id } : null;
  }

  return null;
}

export function videoEmbedSrc(video: VideoEmbed) {
  if (video.provider === "youtube") {
    return `https://www.youtube-nocookie.com/embed/${video.id}`;
  }
  return `https://player.vimeo.com/video/${video.id}`;
}

export function youtubeWatchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function youtubeThumbnailUrl(
  id: string,
  quality: "hqdefault" | "maxresdefault" = "hqdefault",
) {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

/** Public oEmbed title for a YouTube id. Used for VideoObject names. */
export async function youtubeOEmbedTitle(id: string): Promise<string | null> {
  try {
    const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      youtubeWatchUrl(id),
    )}&format=json`;
    const response = await fetch(url, {
      next: { revalidate: 86_400 },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { title?: unknown };
    return typeof data.title === "string" && data.title.trim()
      ? data.title.trim()
      : null;
  } catch {
    return null;
  }
}
