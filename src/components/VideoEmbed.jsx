export default function VideoEmbed({ youtubeId, title }) {
  return (
    <div className="relative w-full rounded-[18px] overflow-hidden shadow-[var(--shadow-card)]" style={{ aspectRatio: "16 / 9" }}>
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
