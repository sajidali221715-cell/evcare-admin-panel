"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
  rememberMe: z.boolean().default(false).optional(),
});

export default function LoginPage() {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Mock login success
    console.log(values);
    router.push("/dashboard");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-end p-6 lg:p-12 xl:p-24 overflow-hidden">
      {/* Full Screen Background Image - Flipped to put scooter on the left */}
      <div className="absolute inset-0 z-0 bg-[#E8F3E5]">
        <Image
          src="/scooter.png"
          alt="EV Scooter Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Top Left Logo (Like Figma) */}
      <div className="absolute top-8 left-8 z-10 hidden lg:block">
        <Image
          src="/logo.png"
          alt="EVCARE Logo"
          width={180}
          height={50}
          className="object-contain"
        />
      </div>

      {/* Right Column - Floating Login Card */}
      <div className="relative z-10 w-full max-w-[450px]">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Solid White Floating Card (Figma style) */}
          <div className="rounded-[2rem] bg-white p-8 sm:p-10 shadow-2xl">
            <div className="mb-8 text-center flex flex-col items-center lg:hidden">
              <Image
                src="/logo.png"
                alt="EVCARE Logo"
                width={150}
                height={40}
                className="mb-6"
              />
            </div>
            
            <div className="mb-8 text-left">
              <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">
                Login to your Account
              </h1>
              <p className="text-sm text-muted-foreground font-medium">
                For Better Experience & Management.
              </p>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@evcare.com"
                    {...form.register("email")}
                    className="bg-background h-12 px-4 rounded-xl focus-visible:ring-primary border-border"
                  />
                  {form.formState.errors.email && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Password</Label>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    {...form.register("password")}
                    className="bg-background h-12 px-4 rounded-xl focus-visible:ring-primary border-border"
                  />
                  {form.formState.errors.password && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.password.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="rememberMe"
                    checked={form.watch("rememberMe")}
                    onCheckedChange={(checked) => 
                      form.setValue("rememberMe", checked === true)
                    }
                    className="rounded text-primary data-[state=checked]:bg-primary"
                  />
                  <Label
                    htmlFor="rememberMe"
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    Remember Me
                  </Label>
                </div>
                <Link
                  href="#"
                  className="text-sm font-semibold text-secondary hover:text-secondary/80 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#51A13E] hover:bg-[#438a32] text-white rounded-xl h-12 text-base font-semibold shadow-lg shadow-primary/20 transition-all mt-4"
              >
                Login
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
