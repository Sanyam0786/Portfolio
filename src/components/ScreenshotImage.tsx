import { useState } from 'react'
import { screenshotPreviews } from '../assets/screenshotPreviews'

interface Props {
  src: string
  alt: string
  eager?: boolean
}

export default function ScreenshotImage({ src, alt, eager }: Props) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const preview = screenshotPreviews[src]

  async function reveal(image: HTMLImageElement) {
    try {
      await image.decode()
    } catch {
      // Some browsers reject decode even when the image can be displayed.
      if (!image.naturalWidth) {
        setStatus('error')
        return
      }
    }
    setStatus('ready')
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-200 dark:bg-slate-700">
      {preview && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 scale-110 bg-cover bg-top blur-md motion-safe:transition-opacity motion-safe:duration-300 ${status === 'ready' ? 'opacity-0' : ''}`}
          style={{ backgroundImage: `url("${preview}")` }}
        />
      )}
      <img
        src={src}
        alt={alt}
        draggable={false}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={event => reveal(event.currentTarget)}
        onError={() => setStatus('error')}
        className={`absolute inset-0 h-full w-full object-cover object-top motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-out ${
          status === 'ready' ? 'opacity-100' : 'opacity-0 motion-safe:translate-y-3'
        }`}
      />
      {status === 'error' && (
        <span className="absolute inset-0 grid place-items-center bg-black/50 text-sm text-white">
          Screenshot unavailable
        </span>
      )}
    </div>
  )
}
