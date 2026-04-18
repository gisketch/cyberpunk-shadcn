"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { toast } from "sonner"

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"

const schema = z.object({
  theme: z.enum(["oled", "tactical", "amber"]),
  gridDensity: z.number().min(0).max(100),
  animations: z.boolean(),
  scanlines: z.boolean(),
})

type FormValues = z.infer<typeof schema>

export default function FormPreferencesDemo() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      theme: "oled",
      gridDensity: 50,
      animations: true,
      scanlines: true,
    },
  })

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) => {
          toast.success("Preferences saved", {
            description: `${values.theme.toUpperCase()} • grid ${values.gridDensity}%`,
          })
        })}
        className="grid w-full max-w-lg gap-6"
      >
        <FormField
          control={form.control}
          name="theme"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Display Theme</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="oled">OLED_BLACK</SelectItem>
                  <SelectItem value="tactical">TACTICAL_GREEN</SelectItem>
                  <SelectItem value="amber">AMBER_CRT</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gridDensity"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel>Grid Density</FormLabel>
                <span className="font-heading text-xs text-brand-core">
                  {field.value}%
                </span>
              </div>
              <FormControl>
                <Slider
                  value={field.value}
                  onValueChange={(v) =>
                    field.onChange(Array.isArray(v) ? v[0] : v)
                  }
                  max={100}
                  step={5}
                >
                  <SliderControl>
                    <SliderTrack>
                      <SliderIndicator />
                    </SliderTrack>
                    <SliderThumb />
                  </SliderControl>
                  <SliderValue className="sr-only" />
                </Slider>
              </FormControl>
              <FormDescription>Background tactical grid intensity.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-3">
          <FormField
            control={form.control}
            name="animations"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between gap-4 border border-line-soft/25 bg-surface-panel-strong p-3">
                <div>
                  <FormLabel>Motion</FormLabel>
                  <FormDescription>
                    Enable hover flicker + panel animations.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="scanlines"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between gap-4 border border-line-soft/25 bg-surface-panel-strong p-3">
                <div>
                  <FormLabel>Scanlines</FormLabel>
                  <FormDescription>
                    CRT interlace overlay on panels.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <Button type="submit">Save Preferences</Button>
      </form>
    </Form>
  )
}
