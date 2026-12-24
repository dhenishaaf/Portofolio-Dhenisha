import { useCallback, useEffect, useRef, useState } from 'react'
import FadeIn from './FadeIn'
import { trainingResources, trainingSlides, trainingStages } from '../data/training'

function SlideMedia({ slide, compact = false }) {
  const [failed, setFailed] = useState(false)

  if (!failed) {
    if (!compact && slide.isPortrait) {
      return (
        <div className="relative w-full h-full bg-neutral-900 overflow-hidden">
          <img
            src={slide.src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-55 select-none pointer-events-none"
          />
          <img
            src={slide.src}
            alt={slide.title}
            onError={() => setFailed(true)}
            draggable={false}
            className="relative z-10 w-full h-full object-contain select-none"
          />
        </div>
      )
    }

    return (
      <img
        src={slide.src}
        alt={slide.title}
        onError={() => setFailed(true)}
        draggable={false}
        className={`w-full h-full object-cover select-none ${
          slide.isPortrait ? 'object-top' : 'object-center'
        }`}
      />
    )
  }

  return (
    <div
      className={`w-full h-full bg-neutral-100 flex flex-col items-center justify-center text-center select-none ${
        compact ? 'p-2' : 'px-8 py-12'
      }`}
    >
      {compact ? (
        <span className="text-[11px] font-mono text-neutral-400">
          {slide.format.split(' ')[0]}
        </span>
      ) : (
        <div className="max-w-md space-y-3">
          <div className="w-11 h-11 rounded-full border border-neutral-300 mx-auto flex items-center justify-center text-neutral-400">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="4" width="18" height="16" rx="2.5" />
              <circle cx="8.5" cy="9.5" r="1.5" />
              <path d="M21 16l-5-5L5 20" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-medium">
            {slide.format}
          </p>
          <h3 className="text-lg font-semibold text-neutral-800">{slide.title}</h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Place this photo at <code className="font-mono text-neutral-600">public{slide.src}</code> to display it here.
          </p>
        </div>
      )}
    </div>
  )
}

export default function TrainingProgram() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)
  const total = trainingSlides.length

  const goTo = useCallback((index) => {
    setActiveIndex(((index % total) + total) % total)
  }, [total])

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo])
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 6000)
    return () => clearInterval(timer)
  }, [paused, total])

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') goPrev()
    if (e.key === 'ArrowRight') goNext()
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 40) {
      if (delta > 0) goPrev()
      else goNext()
    }
    touchStartX.current = null
  }

  const current = trainingSlides[activeIndex]

  return (
    <section id="training" className="px-6 md:px-20 py-28 bg-[#f7f5f2]">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="uppercase tracking-[0.25em] text-xs text-neutral-400 mb-4 font-medium">
            Training Program
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900">
                Training & Facilitation
              </h2>
              <p className="text-neutral-500 text-sm md:text-base max-w-xl mt-4 leading-relaxed">
                Highlights from onsite workshops and online training sessions delivered for educators, schools, and universities.
              </p>
            </div>
            <div className="flex items-center gap-3 self-start md:self-auto">
              <span className="text-xs font-mono text-neutral-400">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous training photo"
                className="w-10 h-10 rounded-full border border-neutral-300 bg-white/70 hover:bg-white hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 flex items-center justify-center transition-all cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next training photo"
                className="w-10 h-10 rounded-full border border-neutral-300 bg-white/70 hover:bg-white hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 flex items-center justify-center transition-all cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </FadeIn>

        {/* SLIDESHOW */}
        <FadeIn delay={0.08}>
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="outline-none"
            aria-roledescription="carousel"
            aria-label="Training program photos"
          >
            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white aspect-[16/10] md:aspect-[16/9]">
              <div
                className="flex h-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {trainingSlides.map((slide) => (
                  <div key={slide.id} className="w-full h-full flex-shrink-0">
                    <SlideMedia slide={slide} />
                  </div>
                ))}
              </div>
            </div>

            {/* Active Caption Bar */}
            <div className="mt-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-medium mb-1.5">
                  {current.format} · {current.location}
                </p>
                <h3 className="text-lg font-semibold text-neutral-900">{current.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mt-1">{current.caption}</p>
              </div>
              <div className="flex items-center gap-2 pt-1 flex-shrink-0">
                {trainingSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-neutral-900'
                        : 'w-2 bg-neutral-300 hover:bg-neutral-500'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {trainingSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`View photo ${idx + 1}: ${slide.title}`}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'border-neutral-900 ring-1 ring-neutral-900/20 opacity-100'
                      : 'border-neutral-200 opacity-60 hover:opacity-100'
                  }`}
                >
                  <SlideMedia slide={slide} compact />
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* END-TO-END DESCRIPTION */}
        <FadeIn delay={0.12}>
          <div className="mt-16 pt-14 border-t border-neutral-200/80 grid md:grid-cols-[300px_1fr] gap-10 items-start">
            <div>
              <p className="uppercase tracking-[0.2em] text-xs text-neutral-400 font-medium mb-3">
                End-to-End Execution
              </p>
              <h3 className="text-2xl font-semibold text-neutral-900 leading-snug">
                Running training programs from planning to evaluation.
              </h3>
            </div>
            <div>
              <p className="text-neutral-600 text-base leading-relaxed mb-10">
                Experienced in running end-to-end training programs — starting from analyzing participant needs and designing structured learning agendas, preparing slide decks and hands-on modules, facilitating live onsite workshops and online sessions, providing direct mentoring during practice, through to post-training evaluation and follow-up support.
              </p>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                {trainingStages.map((stage) => (
                  <div key={stage.step} className="border-t border-neutral-200 pt-4">
                    <p className="text-xs font-mono text-neutral-400 mb-2">{stage.step}</p>
                    <h4 className="text-sm font-semibold text-neutral-900 mb-1.5">{stage.title}</h4>
                    <p className="text-xs text-neutral-500 leading-relaxed">{stage.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* TRAINING RESOURCES */}
        <FadeIn delay={0.16}>
          <div className="mt-20 pt-14 border-t border-neutral-200/80">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="uppercase tracking-[0.2em] text-xs text-neutral-400 font-medium mb-2">
                  Training Resources
                </p>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900">
                  Decks, Handouts & Worksheets
                </h3>
              </div>
              <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
                Downloadable PDF materials created for teacher workshops, student bootcamps, and hands-on classroom sessions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {trainingResources.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`training-resource-${resource.id}`}
                  className="bg-white rounded-3xl overflow-hidden border border-neutral-200/80 hover:border-neutral-400 hover:-translate-y-0.5 transition-all group flex flex-col"
                  style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
                >
                  {resource.thumbnail && (
                    <div className="bg-[#f2f0ec] p-5 flex items-center justify-center border-b border-neutral-100 aspect-[16/10] overflow-hidden">
                      <img
                        src={resource.thumbnail}
                        alt={`Page 1 preview of ${resource.title}`}
                        loading="lazy"
                        draggable={false}
                        className="max-w-full max-h-full w-auto h-auto rounded-lg shadow-md transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-medium mb-3">
                        {resource.type}
                      </p>
                      <h4 className="text-lg font-semibold text-neutral-900 group-hover:text-black mb-2 leading-snug">
                        {resource.title}
                      </h4>
                      <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                        {resource.desc}
                      </p>
                    </div>
                    <div className="border-t border-neutral-100 pt-4 flex items-center justify-between text-xs text-neutral-400">
                      <span>{resource.tools}</span>
                      <span className="text-neutral-700 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Open PDF →
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
