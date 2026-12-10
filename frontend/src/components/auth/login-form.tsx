import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import AuthHeader from "./auth-header"

export default function LoginForm()
{
    return (
        <form className="w-full max-w-sm border rounded-md p-6">
            <FieldGroup>
                <AuthHeader title="Welcome back" subtitle="Sign in to your Evently account" />

                <Field>
                    <FieldLabel className="text-xs" htmlFor="email">Email</FieldLabel>
                    <Input id="email" type="email" placeholder="you@example.com" />
                </Field>
                <Field>
                    <FieldLabel className="text-xs" htmlFor="password">Password</FieldLabel>
                    <Input id="password" type="password" />
                </Field>

                <Button type="button" className="w-full cursor-pointer">
                    Sign in
                </Button>

                <p className="text-sm text-center text-gray-700">
                    Don&apos;t have an account?{" "}
                    <Link href="/register" className="text-blue-600">Register</Link>
                </p>
            </FieldGroup>
        </form>
    )
}
