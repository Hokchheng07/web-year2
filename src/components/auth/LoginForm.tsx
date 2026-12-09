"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useForm } from "react-hook-form";
import {redirect} from 'next/navigation'
const inputClass =
  "h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export default function LoginForm() {

    // useForm ( register, handleSubmit, formState )

    const { register, handleSubmit } = useForm({
      defaultValues: {
        email: "istad@gmail.com",
        password: "Hokchheng0909!",
      },
    });

    // logic handle login

    const onhandleLoginForm = async (e: { email: string; password: string }) => {
        
        const response = await fetch('/api/auth/login',{

            method: 'POST',
            headers : {'Content-type' : 'application/json'},
            body: JSON.stringify(e)

        })

        if(response.ok){
            const responseData = await response.json();
            console.log(`User Login request Data : ${responseData.message}`);
         
        }

    }


  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md [--card-spacing:--spacing(6)]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold">
            <h1>Welcome back</h1>
          </CardTitle>
          <CardDescription>Enter your details to log in</CardDescription>
        </CardHeader>

        <CardContent>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit(onhandleLoginForm)}>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
                required
                {...register("email")}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="Your password"
                className={inputClass}
                required
                {...register("password")}
              />
            </div>

            <Button type="submit" className="mt-2 h-10 w-full">
              Log in
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-medium text-foreground underline-offset-4 hover:underline">
                Register
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
