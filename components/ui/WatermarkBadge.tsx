"use client";

export function WatermarkBadge() {
  return (
    <a
      href="https://www.anasqadri-dev.me/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 left-4 z-40 flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs text-muted backdrop-blur-sm transition-colors hover:text-gold"
    >
      <span>Built by</span>
      <span className="font-medium text-white">anasqadri-dev.me</span>
    </a>
  );
}