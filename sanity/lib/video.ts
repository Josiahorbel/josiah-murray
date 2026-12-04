export type VideoEmbed = {
  provider: "youtube" | "vimeo";
  id: string;
};

const YOUTUBE_ID = /^[A-Za-z0-9_-]{6,20}$/;

export function parseVideoUrl(input: string | null | undefined): VideoEmbed | null {
  if (!input) return null;

  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "").toLowerCase();

  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id && YOUTUBE_ID.test(id) ? { provider: "youtube", id } : null;
  }

  if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    const parts = url.pathname.split("/").filter(Boolean);
    const watchId = url.searchParams.get("v");
    if (parts[0] === "watch" && watchId && YOUTUBE_ID.test(watchId)) {
      return { provider: "youtube", id: watchId };
    }
    if (
      (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") &&
      parts[1] &&
      YOUTUBE_ID.test(parts[1])
    ) {
      return { provider: "youtube", id: parts[1] };
    }
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = url.pathname.split("/").filter(Boolean).find((part) => /^\d+$/.test(part));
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
