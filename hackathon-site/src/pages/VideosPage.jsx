import { useState } from 'react'
import { Play } from 'lucide-react'
import { VIDEOS, EVENT } from '../data/siteData'

function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
      <div className="relative aspect-video bg-ink-950">
        {playing ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.label}`}
            className="group relative h-full w-full"
          >
            <img
              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt={video.label}
              className="h-full w-full object-cover opacity-85 transition group-hover:scale-[1.02] group-hover:opacity-100"
            />
            <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/15">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-gold-bright text-white shadow-xl transition group-hover:scale-110">
                <Play className="ml-0.5 h-7 w-7 fill-white" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="flex items-center justify-between px-6 py-4">
        <h2 className="font-display text-2xl text-ink-950">{video.label}</h2>
        <span className="rounded-full bg-gold-bright/10 px-3 py-1 font-mono text-xs font-bold uppercase text-gold-bright">
          {video.source}
        </span>
      </div>
    </div>
  )
}

export function VideosPage() {
  return (
    <main className="min-h-screen bg-paper pt-[72px]">
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
            Videos
          </div>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-7xl">
            Watch
            <span className="block text-gold-bright">and get ready.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Videos from {EVENT.name} {EVENT.year}. Press play to watch them here.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </main>
  )
}
