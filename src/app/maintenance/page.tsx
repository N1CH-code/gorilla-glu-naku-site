export default function MaintenancePage() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/404-photo.jpg)' }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex flex-col items-center">
        <p className="text-white/90 text-center text-2xl font-heading uppercase tracking-wider drop-shadow-lg leading-relaxed px-4 mt-[50pt]">
          We&apos;re taking a break.<br />
          Be back soon.
        </p>
        <span className="text-3xl font-bold text-accent -mt-[160pt]">WOOPAA!</span>
      </div>
    </div>
  )
}
