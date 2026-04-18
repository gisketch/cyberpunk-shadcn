"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { toast } from "sonner"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const schema = z.object({
  callsign: z.string().min(2, "At least 2 characters").max(24),
  briefing: z
    .string()
    .min(10, "Briefing must be at least 10 characters")
    .max(500),
  protocol: z.enum(["alpha", "beta", "gamma"], {
    message: "Select a routing protocol",
  }),
  encryption: z.enum(["standard", "military", "quantum"]),
  threshold: z.number().min(0).max(100),
  deployDate: z.date({ message: "Deployment date required" }),
  enableTelemetry: z.boolean(),
  channels: z.array(z.string()).min(1, "Select at least one channel"),
  acknowledge: z.boolean().refine((v) => v === true, {
    message: "You must acknowledge the protocol",
  }),
})

type FormValues = z.infer<typeof schema>

const CHANNELS = [
  { id: "uhf", label: "UHF_BAND" },
  { id: "vhf", label: "VHF_BAND" },
  { id: "sat", label: "SATELLITE" },
  { id: "mesh", label: "MESH_RELAY" },
] as const

export default function FormDemo() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      callsign: "",
      briefing: "",
      protocol: "alpha",
      encryption: "military",
      threshold: 64,
      enableTelemetry: true,
      channels: ["uhf"],
      acknowledge: false,
    },
  })

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) => {
          toast.success(`Deployment queued: ${values.callsign}`, {
            description: `${values.protocol.toUpperCase()} / ${values.encryption.toUpperCase()} @ ${format(values.deployDate, "yyyy.MM.dd")}`,
          })
        })}
        className="grid w-full max-w-2xl gap-6"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="callsign"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Callsign</FormLabel>
                <FormControl>
                  <Input placeholder="GHOST_07" {...field} />
                </FormControl>
                <FormDescription>Operator identifier.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="protocol"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Routing Protocol</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="SELECT_PROTOCOL..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="alpha">ALPHA_ROUTING</SelectItem>
                    <SelectItem value="beta">BETA_PROXY</SelectItem>
                    <SelectItem value="gamma">GAMMA_NODE</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="briefing"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mission Briefing</FormLabel>
              <FormControl>
                <Textarea
                  rows={4}
                  placeholder="Describe operational parameters..."
                  {...field}
                />
              </FormControl>
              <FormDescription>
                10–500 characters. Logged to ops archive.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="encryption"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Encryption Level</FormLabel>
              <FormControl>
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  orientation="horizontal"
                  className="flex flex-wrap gap-4"
                >
                  {[
                    { value: "standard", label: "Standard" },
                    { value: "military", label: "Military Grade" },
                    { value: "quantum", label: "Quantum" },
                  ].map((opt) => (
                    <div key={opt.value} className="flex items-center gap-2">
                      <RadioGroupItem
                        value={opt.value}
                        id={`enc-${opt.value}`}
                      />
                      <Label
                        htmlFor={`enc-${opt.value}`}
                        className="cursor-pointer peer-data-checked:font-bold peer-data-checked:text-brand-core"
                      >
                        {opt.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="threshold"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel>Signal Threshold</FormLabel>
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
                    step={1}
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
                <FormDescription>Minimum RSSI to engage.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="deployDate"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Deployment Date</FormLabel>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        variant="outline"
                        data-empty={!field.value}
                        className={cn(
                          "justify-start gap-3 font-heading tracking-widest",
                          "data-[empty=true]:text-text-low"
                        )}
                      >
                        <CalendarIcon className="size-4" />
                        {field.value ? (
                          format(field.value, "yyyy.MM.dd")
                        ) : (
                          <span>SELECT_DATE</span>
                        )}
                      </Button>
                    }
                  />
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="channels"
          render={() => (
            <FormItem>
              <FormLabel>Comms Channels</FormLabel>
              <FormDescription>Select one or more bands.</FormDescription>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {CHANNELS.map((ch) => (
                  <FormField
                    key={ch.id}
                    control={form.control}
                    name="channels"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(ch.id)}
                            onCheckedChange={(checked) => {
                              const next = checked
                                ? [...(field.value ?? []), ch.id]
                                : (field.value ?? []).filter(
                                    (v) => v !== ch.id
                                  )
                              field.onChange(next)
                            }}
                          />
                        </FormControl>
                        <FormLabel className="cursor-pointer font-body text-sm font-normal normal-case tracking-normal">
                          {ch.label}
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="enableTelemetry"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between gap-4 border border-line-soft/25 bg-surface-panel-strong p-4">
              <div className="space-y-1">
                <FormLabel>Live Telemetry</FormLabel>
                <FormDescription>
                  Stream operational data to command in real-time.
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
          name="acknowledge"
          render={({ field }) => (
            <FormItem className="flex items-start gap-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="cursor-pointer">
                  Acknowledge Rules of Engagement
                </FormLabel>
                <FormDescription>
                  I have reviewed protocol ROE-7 and accept all directives.
                </FormDescription>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <div className="flex gap-3">
          <Button type="submit">Deploy</Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
          >
            Reset
          </Button>
        </div>
      </form>
    </Form>
  )
}
