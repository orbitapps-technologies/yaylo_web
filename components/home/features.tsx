import { MapPin, MessageCircle, BadgeCheck, ShieldAlert } from 'lucide-react'

const features = [
  {
    icon: MapPin,
    title: 'Location-based discovery',
    body: 'See men nearby on your Match feed, sorted by distance, so real connections are just around the corner.',
  },
  {
    icon: MessageCircle,
    title: 'Real-time messaging & chat',
    body: 'Instant, reliable one-to-one chat that keeps conversations flowing the moment you connect.',
  },
  {
    icon: BadgeCheck,
    title: 'Safe & verified profiles',
    body: 'Every account signs in with Google, cutting down on fakes and keeping the community authentic.',
  },
  {
    icon: ShieldAlert,
    title: 'Strict community moderation',
    body: 'Report and block in one tap. Zero tolerance for harassment, hate speech, nudity, or spam.',
  },
]

export function Features() {
  return (
    <section aria-labelledby="features-heading" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand-gradient">Why Yaylo</p>
          <h2 id="features-heading" className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Built for genuine connections, designed for safety.
          </h2>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-white/20"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-gradient">
                <Icon className="size-5 text-white" aria-hidden />
              </span>
              <h3 className="font-heading text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
