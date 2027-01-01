import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import IPhoneFrame from './IPhoneFrame'
import ScreenshotImage from './ScreenshotImage'

interface Props {
  screenshots: string[]
  index: number
  title: string
  className?: string
}

export default function ScreenshotGallery({ screenshots, index, title, className }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [position, setPosition] = useState<number | null>(null)
  const swipe = useRef<{ x: number, y: number } | null>(null)
  const dragged = useRef(false)
  const direction = useRef(1)
  const reducedMotion = useReducedMotion()
  const count = screenshots.length
  const current = position ?? index
  const description = (i: number) => `${title} screenshot ${i + 1} of ${count}`
  const control = 'grid h-11 w-11 place-items-center rounded-full bg-white/10 enabled:hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed'

  function move(step: number) {
    const next = current + step
    if (next < 0 || next >= count) return
    direction.current = step
    setPosition(next)
  }

  return (
    <div className={`relative ${className ?? ''}`}>
      <IPhoneFrame src={screenshots[index]} alt={description(index)} />
      <button
        type="button"
        aria-label={`Enlarge ${description(index)}`}
        className="absolute inset-0 z-30 cursor-grab active:cursor-grabbing rounded-[2.4rem] focus-visible:outline-sky-500"
        onClick={() => {
          setPosition(index)
          dialog.current?.showModal()
        }}
      />
      <dialog
        ref={dialog}
        aria-label={`${title} screenshots`}
        className="screenshot-viewer fixed inset-0 m-0 h-[100dvh] w-full max-h-none max-w-none bg-transparent text-white overscroll-contain backdrop:bg-black/60"
        onPointerDown={event => event.stopPropagation()}
        onClose={() => setPosition(null)}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}
      >
        {position !== null && (
          <div
            className="flex h-full touch-pinch-zoom select-none flex-col items-center justify-center gap-3"
            onClick={event => {
              if (!dragged.current && event.target === event.currentTarget) dialog.current?.close()
            }}
            onPointerDown={event => {
              dragged.current = false
              if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element) || event.target.closest('button')) return
              swipe.current = { x: event.clientX, y: event.clientY }
              event.target.setPointerCapture(event.pointerId)
            }}
            onPointerCancel={() => { swipe.current = null }}
            onPointerUp={event => {
              const start = swipe.current
              swipe.current = null
              if (!start) return
              const dx = event.clientX - start.x
              dragged.current = Math.abs(dx) > 5
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
                move(dx < 0 ? 1 : -1)
              }
            }}
          >
            <button type="button" aria-label="Close preview" className={`${control} absolute right-3 top-3 z-30 bg-black/80`} onClick={() => dialog.current?.close()}>
              <X />
            </button>
            <IPhoneFrame
              className="cursor-grab active:cursor-grabbing w-[min(86vw,calc(45dvh_-_32px))]"
              src={screenshots[current]}
              alt={description(current)}
              slide={
                <AnimatePresence initial={false} custom={direction.current}>
                  <motion.div
                    key={position}
                    className="absolute inset-0"
                    custom={direction.current}
                    variants={{
                      enter: (step: number) => ({ x: `${step * 100}%` }),
                      exit: (step: number) => ({ x: `${-step * 100}%` }),
                    }}
                    initial="enter"
                    animate={{ x: '0%' }}
                    exit="exit"
                    transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
                  >
                    <ScreenshotImage src={screenshots[current]} alt={description(current)} eager />
                  </motion.div>
                </AnimatePresence>
              }
            />
            {count > 1 && (
              <div className="flex items-center gap-4">
                <button type="button" aria-label="Previous screenshot" disabled={current === 0} className={control} onClick={() => move(-1)}>
                  <ChevronLeft />
                </button>
                <span aria-live="polite" className="text-sm tabular-nums">{current + 1} / {count}</span>
                <button type="button" aria-label="Next screenshot" disabled={current === count - 1} className={control} onClick={() => move(1)}>
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </div>
  )
}
