import Link from "next/link";
import { ExternalLink } from "lucide-react";
import notificationsData from "./notifications.json";

interface NotificationLink {
  label: string;
  url: string;
}

interface NotificationItem {
  title: string;
  message?: string;
  date?: string;
  images?: string[];
  links?: NotificationLink[];
}

const notifications: NotificationItem[] = notificationsData;

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:")
  );
}

export default function NotificationPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Notifications
      </h1>

      <div className="mt-8 space-y-4">
        {notifications.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-gray-400">
            No notifications yet.
          </div>
        ) : (
          notifications.map((item, index) => {
            const validImages = (item.images ?? []).filter(
              (src) => typeof src === "string" && isSafeUrl(src)
            );
            const validLinks = (item.links ?? []).filter(
              (link) =>
                link &&
                typeof link.url === "string" &&
                isSafeUrl(link.url)
            );

            return (
              <article
                key={`${item.title}-${index}`}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold text-white">
                    {item.title}
                  </h2>
                  {item.date && (
                    <time className="font-mono text-xs text-gray-400">
                      {item.date}
                    </time>
                  )}
                </div>

                {item.message && (
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-300">
                    {item.message}
                  </p>
                )}

                {validImages.length > 0 && (
                  <div
                    className={`mt-4 grid gap-3 ${
                      validImages.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {validImages.map((src, imgIndex) => (
                      <img
                        key={`${src}-${imgIndex}`}
                        src={src.trim()}
                        alt={`${item.title} image ${imgIndex + 1}`}
                        className="w-full rounded-lg border border-white/10 object-cover"
                      />
                    ))}
                  </div>
                )}

                {validLinks.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {validLinks.map((link, linkIndex) => {
                      const url = link.url.trim();
                      const label = link.label?.trim() || url;
                      const isInternal = url.startsWith("/");

                      if (isInternal) {
                        return (
                          <Link
                            key={`${url}-${linkIndex}`}
                            href={url}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-300 transition hover:bg-purple-500/20 hover:text-white"
                          >
                            {label}
                          </Link>
                        );
                      }

                      return (
                        <a
                          key={`${url}-${linkIndex}`}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-300 transition hover:bg-purple-500/20 hover:text-white"
                        >
                          <span>{label}</span>
                          <ExternalLink size={12} />
                        </a>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </main>
  );
}
