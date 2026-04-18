"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { toast } from "sonner"
import { KeyRoundIcon, UserIcon } from "lucide-react"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

const schema = z.object({
  operator: z
    .string()
    .min(3, "Operator ID must be at least 3 characters")
    .regex(/^[A-Z0-9_-]+$/i, "Alphanumeric, underscore, and dash only"),
  passphrase: z
    .string()
    .min(8, "Passphrase must be at least 8 characters"),
  remember: z.boolean(),
})

type FormValues = z.infer<typeof schema>

export default function FormAuthDemo() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { operator: "", passphrase: "", remember: false },
  })

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) => {
          toast.success(`Authenticating ${values.operator}`)
        })}
        className="grid w-full max-w-sm gap-5"
      >
        <FormField
          control={form.control}
          name="operator"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Operator ID</FormLabel>
              <FormControl>
                <div className="relative">
                  <UserIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-low" />
                  <Input
                    className="pl-9"
                    placeholder="OPERATOR_ID"
                    autoComplete="username"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="passphrase"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Passphrase</FormLabel>
              <FormControl>
                <div className="relative">
                  <KeyRoundIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-low" />
                  <Input
                    type="password"
                    className="pl-9"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="remember"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormLabel className="cursor-pointer font-body text-sm font-normal normal-case tracking-normal">
                Remember this terminal
              </FormLabel>
            </FormItem>
          )}
        />

        <Button type="submit">Authenticate</Button>
      </form>
    </Form>
  )
}
