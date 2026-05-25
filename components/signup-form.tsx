"use client"
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { SubmitEvent, useState } from "react";
import { toast } from "sonner";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
    /** menyiapkan state untuk setiap input */
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [role, setRole] = useState<string>("");

    async function handleRegister(event: SubmitEvent<HTMLFormElement>) {
      try {
          event.preventDefault();
          const url = `${process.env.NEXT_PUBLIC_BASE_URL}/auth/register`;
          const payload = new FormData();
          payload.append("name", name);
          payload.append("email", email);
          payload.append("password", password);
          payload.append("role", role);

          /** mengirim ke BE */
          const response = await fetch(url, {
              method: "POST",
              body: payload,
          });
          /** mengatasi respons data */
          const responseData = await response.json();
          const message: string | {(key:string ): string} = typeof responseData.message == `string` ? responseData?.message : Object.values(responseData?.message).join(",");

          const status: boolean = responseData?.status || false
          if (!response.ok || !status) {
              toast.error(message as string || "Registrasi gagal",{className: `bg-rose-500 text-rose-500`});
              return;
          }
           toast.success(message as string ||"Registrasi berhasil!",{className: `bg-green-500 text-green-500`});
           /** pindah ke halaman login */
      } catch (error) {          
        console.log(error);
        toast.error("Terjadi kesalahan saat registrasi",{className: `bg-rose-500 text-rose-500`});
      }

    }
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props} onSubmit={handleRegister}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Fill in the form below to create your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>
          <Input 
          value={name}
          onChange={e => setName(e.target.value)}
          id="name" type="text" placeholder="John Doe" required />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input 
          value={email}
          onChange={e => setEmail(e.target.value)}
          id="email" type="email" placeholder="m@example.com" required />
          <FieldDescription>
            We&apos;ll use this to contact you. We will not share your email
            with anyone else.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input 
          value={password}
          onChange={e => setPassword(e.target.value)}
          id="password" type="password" required />
          <FieldDescription>
            Must be at least 8 characters long.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="role">pilih role</FieldLabel>
          <Select value={role} onValueChange={value => setRole(value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="user">User</SelectItem>
            </SelectContent>
          </Select>
          {/* <FieldDescription>Please confirm your password.</FieldDescription> */}
        </Field>
        <Field>
          <Button type="submit">Create Account</Button>
          <Button variant="outline" type= "button">
            masuk dengan google
          </Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <Button variant="outline" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                fill="currentColor"
              />
            </svg>
            Sign up with GitHub
          </Button>
          <FieldDescription className="px-6 text-center">
            Already have an account? <a href="/login">Login</a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );

}