import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import AuthHeader from "./auth-header"

export default function RegisterForm()
{
    return (
        <form className="w-full max-w-sm border rounded-md p-6">
            <FieldGroup>
                <AuthHeader title="Create an account" subtitle="Start booking events with Evently" />

                <Field>
                    <FieldLabel className="text-xs" htmlFor="name">Name</FieldLabel>
                    <Input id="name" type="text" placeholder="Your name" />
                </Field>
                <Field>
                    <FieldLabel className="text-xs" htmlFor="email">Email</FieldLabel>
                    <Input id="email" type="email" placeholder="you@example.com" />
                </Field>
                <Field>
                    <FieldLabel className="text-xs" htmlFor="password">Password</FieldLabel>
                    <Input id="password" type="password" />
                </Field>
                <Field>
                    <FieldLabel className="text-xs" htmlFor="password_confirmation">Confirm password</FieldLabel>
                    <Input id="password_confirmation" type="password" />
                </Field>

                <Button type="button" className="w-full cursor-pointer">
                    Create account
                </Button>

                <p className="text-sm text-center text-gray-700">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-600">Sign in</Link>
                </p>
            </FieldGroup>
        </form>
    )
}
