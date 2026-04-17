"use client"

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider"

export default function SliderDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Slider defaultValue={92.4} max={100} step={0.1}>
        <div className="mb-1 flex items-center justify-between">
          <SliderLabel>Decryption Protocol</SliderLabel>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
          </SliderTrack>
          <SliderThumb />
        </SliderControl>
      </Slider>

      <Slider defaultValue={64} max={100} step={1}>
        <div className="mb-1 flex items-center justify-between">
          <SliderLabel>Uplink Signal</SliderLabel>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
          </SliderTrack>
          <SliderThumb />
        </SliderControl>
      </Slider>

      <Slider defaultValue={84} max={100} step={1} variant="alert">
        <div className="mb-1 flex items-center justify-between">
          <SliderLabel>Core Temp</SliderLabel>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
          </SliderTrack>
          <SliderThumb />
        </SliderControl>
      </Slider>
    </div>
  )
}

