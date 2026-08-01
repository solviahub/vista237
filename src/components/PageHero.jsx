export default function PageHero({ image, eyebrow, title, subtitle, compact = false }) {
  return (
    <section
      className={`relative flex items-end ${compact ? "h-[46vh] min-h-[340px]" : "h-[62vh] min-h-[440px]"}`}
    >
      <img
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="relative container-vista w-full px-6 md:px-10 lg:px-16 pb-14">
        {eyebrow && <p className="eyebrow !text-[var(--color-sand)] mb-4">{eyebrow}</p>}
        <h1 className="font-display text-4xl md:text-6xl font-bold text-white text-balance max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-white/80 max-w-xl text-base md:text-lg text-balance">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
