export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] animate-blob rounded-full bg-amber-300/10 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-[32rem] w-[32rem] animate-blob rounded-full bg-sky-300/15 blur-3xl [animation-delay:-4s]" />
      <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] animate-blob rounded-full bg-rose-300/15 blur-3xl [animation-delay:-8s]" />
    </div>
  )
}