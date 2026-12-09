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
import { useForm, type FieldValues } from "react-hook-form";
import { redirect } from "next/navigation";
const inputClass =
  "h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export default function RegisterForm() {

    // useForm ( register, handleSubmit, formState )
    
    const { register, handleSubmit, formState : {errors} } = useForm({
      defaultValues: {
        username: "ISTAD",
        phoneNumber: "0101010101",
        address: {
          addressLine1: "string",
          addressLine2: "string",
          road: "string",
          linkAddress: "string",
        },
        email: "string",
        password: "Yox4?%5RdKshwGlIpHfL",
        confirmPassword: "7o$cWR1mIi2haFK",
        profile: 'https://i.pinimg.com/736x/a9/80/e4/a980e45b19ffd53f2bff34734b1a644b.jpg',
      },
    });

    // logic handle register


    const onhandleRegisterForm = async (e: FieldValues) => {
        console.log('======= Output from input Form : ', e)
        
        const response = await fetch('/api/auth/Register',{
            method : 'POST',
            headers : {'Content-type' : 'application/json'},
            body: JSON.stringify(e)
        })
        if (response.ok){
            const responseData = await response.json()
            console.log(`=== User register Data : ${responseData.message}` )
            redirect("/login");
        }
    }


  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md [--card-spacing:--spacing(6)]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold">
            <h1>Create an account</h1>
          </CardTitle>
          <CardDescription>Enter your details to register</CardDescription>
        </CardHeader>

        <CardContent>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit(onhandleRegisterForm)}>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="username" className="text-sm font-medium">
                Username
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="Your username"
                className={inputClass}
                required
                {...register("username")}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="phoneNumber" className="text-sm font-medium">
                Phone number
              </label>
              <input
                id="phoneNumber"
                type="tel"
                autoComplete="tel"
                placeholder="012 345 678"
                className={inputClass}
                required
                {...register("phoneNumber")}
              />
            </div>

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
                autoComplete="new-password"
                placeholder="Create a password"
                className={inputClass}
                required
                {...register("password")}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Repeat your password"
                className={inputClass}
                required
                {...register("confirmPassword")}
              />
            </div>

            <Button type="submit" className="mt-2 h-10 w-full">
              Register
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
                Log in
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
