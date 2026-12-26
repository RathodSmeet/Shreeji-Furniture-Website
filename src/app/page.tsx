export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-teal px-6 text-ground sm:px-18">
      <p className="font-gujarati text-marigold">શ્રીજી ફર્નિચર</p>
      <h1 className="max-w-3xl text-5xl sm:text-7xl">Furniture made to fit your space.</h1>
      <p className="max-w-md text-lg">This website is being built.</p>
      <a
        className="rounded-full bg-marigold px-7 py-4 font-bold text-ink"
        href="https://wa.me/919979286968"
        target="_blank"
        rel="noopener"
      >
        WhatsApp us
      </a>
    </main>
  );
}
