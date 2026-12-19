'use client'

import { useRef, useState } from 'react'
import { assetPath } from '@/lib/assets'

const STOPS = [
  { time: 0, label: 'Morning / Day', clock: '08:00 AM' },
  { time: 100, label: 'High Noon', clock: '12:00 PM' },
  { time: 200, label: 'Dusk / Night', clock: '08:00 PM' },
  { time: 300, label: 'Deep Midnight', clock: '12:00 AM' },
]

export function TimeSlider() {
  const [value, setValue] = useState(0)
  const animRef = useRef<number | null>(null)

  let dayOpacity = 0
  let noonOpacity = 0
  let nightOpacity = 0
  let midnightOpacity = 0

  if (value <= 100) {
    dayOpacity = 1
    noonOpacity = value / 100
  } else if (value <= 200) {
    noonOpacity = 1
    nightOpacity = (value - 100) / 100
  } else {
    nightOpacity = 1
    midnightOpacity = (value - 200) / 100
  }

  const animateTo = (target: number) => {
    if (animRef.current !== null) cancelAnimationFrame(animRef.current)
    const start = value
    const change = target - start
    const duration = 300
    const startTime = performance.now()

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const ease =
        progress < 0.5
          ? 2 * progress * progress
          : -1 + (4 - 2 * progress) * progress
      setValue(start + change * ease)
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step)
      }
    }
    animRef.current = requestAnimationFrame(step)
  }

  return (
    <div className="time-stage-card reveal-on-scroll">
      <div className="time-viewport" id="time-viewport">
        <img
          src={assetPath('/assets/day.png')}
          alt="OffShades Day Lighting"
          className="time-layer layer-day"
          style={{ opacity: dayOpacity }}
        />
        <img
          src={assetPath('/assets/noon.png')}
          alt="OffShades High Noon"
          className="time-layer layer-noon"
          style={{ opacity: noonOpacity }}
        />
        <img
          src={assetPath('/assets/night.png')}
          alt="OffShades Dusk & Night"
          className="time-layer layer-night"
          style={{ opacity: nightOpacity }}
        />
        <img
          src={assetPath('/assets/midnight.png')}
          alt="OffShades Midnight Atmosphere"
          className="time-layer layer-midnight"
          style={{ opacity: midnightOpacity }}
        />
      </div>

      <div className="time-controls-panel">
        <div className="slider-wrapper">
          <div className="range-slider-container">
            <input
              type="range"
              min={0}
              max={300}
              step={0.5}
              value={value}
              onChange={(e) => {
                if (animRef.current !== null) cancelAnimationFrame(animRef.current)
                setValue(parseFloat(e.target.value))
              }}
              className="time-range-input"
              aria-label="Time of Day Slider"
            />
          </div>

          <div className="time-indications-grid">
            {STOPS.map((stop) => {
              const active = Math.abs(value - stop.time) <= 35
              return (
                <button
                  key={stop.time}
                  type="button"
                  className={`time-indication-stop${active ? ' active' : ''}`}
                  onClick={() => animateTo(stop.time)}
                >
                  <span className="stop-tick" />
                  <span className="stop-label">{stop.label}</span>
                  <span className="stop-time">{stop.clock}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
