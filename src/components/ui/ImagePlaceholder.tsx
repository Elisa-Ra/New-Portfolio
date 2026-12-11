type Props = {
  label: string
  displayLabel?: string
  src?: string
  width?: number
  height?: number
  className?: string
}

export default function ImagePlaceholder({
  label,
  displayLabel = label,
  src,
  width = 640,
  height = 480,
  className = '',
}: Props) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-brand/30 bg-linear-to-br from-sky-100 via-rose-100 to-amber-100 text-brand ${className}`}
    >
      <img
        src={src ?? `https://placecats.com/${width}/${height}`}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-slate-950/20" />
      {displayLabel && (
        <>
          <span className="relative rounded-full border border-white/60 bg-white/85 px-3 py-1 text-center text-xs font-medium tracking-wide text-slate-900 shadow-sm backdrop-blur">
            {displayLabel}
          </span>
        </>
      )}
    </div>
  )
}
