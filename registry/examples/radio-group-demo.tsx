"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export default function RadioGroupDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Label>Encryption Level</Label>
      <RadioGroup defaultValue="military" orientation="horizontal">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="standard" id="enc-standard" />
          <Label
            htmlFor="enc-standard"
            className="cursor-pointer peer-data-checked:text-brand-core peer-data-checked:font-bold"
          >
            Standard
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="military" id="enc-military" />
          <Label
            htmlFor="enc-military"
            className="cursor-pointer peer-data-checked:text-brand-core peer-data-checked:font-bold"
          >
            Military Grade
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="quantum" id="enc-quantum" />
          <Label
            htmlFor="enc-quantum"
            className="cursor-pointer peer-data-checked:text-brand-core peer-data-checked:font-bold"
          >
            Quantum
          </Label>
        </div>
      </RadioGroup>
    </div>
  )
}
