import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import ScreenshotGallery from './ScreenshotGallery'

export default function ScreenshotRow({ screenshots, title }: { screenshots: string[], title: string }) {
  const row = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number, left: number } | null>(null)
  const [edges, setEdges] = useState({ previous: false, next: false })
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = row.current!
    function update() {
      const previous = el.scrollLeft > 1
      const next = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
      setEdges(old => old.previous === previous && old.next === next ? old : { previous, next })
    }
    const observer = new ResizeObserver(update)
    observer.observe(el)
    observer.observe(el.firstElementChild!)
    el.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [])

  function scroll(step: number) {
    const el = row.current!
    const cards = el.firstElementChild!.children
    if (cards.length < 2) return
    const stride = (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft
    el.scrollBy({ left: step * stride, behavior: reduced ? 'instant' : 'smooth' })
  }

  const arrow = 'grid h-11 w-11 place-items-center rounded-full border border-slate-400/30 bg-slate-500/10 enabled:hover:bg-slate-500/25 disabled:opacity-30 disabled:cursor-not-allowed'
  return (
    <div className="relative">
      {(edges.previous || edges.next) && (
        <div className="flex justify-end gap-2 sm:absolute sm:right-0 sm:bottom-full">
          <button type="button" aria-label="Scroll screenshots left" className={arrow} disabled={!edges.previous} onClick={() => scroll(-1)}>
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Scroll screenshots right" className={arrow} disabled={!edges.next} onClick={() => scroll(1)}>
            <ChevronRight />
          </button>
        </div>
      )}
      <div ref={row} className="overflow-y-hidden overflow-x-auto scrollbar-thin -mx-6 px-6 py-8">
        <div
          className="flex gap-4 w-max"
          onPointerDown={event => {
            if (event.pointerType !== 'mouse' || event.button !== 0 || !row.current) return
            drag.current = { x: event.clientX, left: row.current.scrollLeft }
            // Capture on the thumbnail so a stationary click still opens it.
            event.target instanceof Element && event.target.setPointerCapture(event.pointerId)
          }}
          onPointerMove={event => {
            if (!drag.current || !row.current || !event.buttons) return
            const dx = event.clientX - drag.current.x
            // Transfer capture after a drag so releasing won't click the thumbnail.
            if (Math.abs(dx) > 5 || event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.setPointerCapture(event.pointerId)
              row.current.scrollLeft = drag.current.left - dx
            }
          }}
          onPointerUp={() => { drag.current = null }}
          onPointerCancel={() => { drag.current = null }}
        >
          {screenshots.map((src, index) => (
            <motion.div key={src} className="flex-shrink-0" whileHover={{ y: reduced ? 0 : -6 }}>
              <ScreenshotGallery screenshots={screenshots} index={index} title={title} className="w-[min(72vw,280px)] sm:w-[300px]" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
