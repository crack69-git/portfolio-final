"use client";
import { authClient } from "@/lib/auth-client";
import { FloppyDisk } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-toastify";

export default function SignUpPage() {
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Form Data:", data);
    const { data: res, error } = await authClient.signIn.email({
      email: data.email, // required
      password: data.password, // required
      rememberMe: true,
      callbackURL: "/authentication/admin/dashboard",
    });
    if (res) {
      router.push("/authentication/admin/dashboard");
      toast.success("Sign in successful! ");
    } else {
      toast.error("Sign in failed. Please try again.");
    }
  };

  return (
    <div className="min-h-calc(100vh-64px)">
      <div className=" max-w-96 mx-auto  border p-4 rounded-lg shadow-lg my-20">
        <Form className="w-full max-w-96" onSubmit={onSubmit}>
          <Fieldset>
            <Fieldset.Legend>Welcome</Fieldset.Legend>
            <Description>Complete the form to sign in</Description>
            <FieldGroup>
              <TextField
                isRequired
                name="email"
                type="email"
                defaultValue="asd@gmail.com"
              >
                <Label>Email</Label>
                <Input placeholder="john@example.com" />
                <FieldError />
              </TextField>
              <TextField
                isRequired
                name="password"
                type="password"
                defaultValue="12345678"
              >
                <Label>Password</Label>
                <Input placeholder="Enter your password" />

                <FieldError />
              </TextField>
            </FieldGroup>
            <Fieldset.Actions>
              <Button type="submit" className="w-full">
                Sign in
              </Button>
            </Fieldset.Actions>
          </Fieldset>
          <div className="flex items-center justify-center gap-2 my-5">
            <span className="h-0.5 bg-gray-500 w-full"></span>
            <span>or</span>
            <span className="h-0.5 bg-gray-500 w-full"></span>
          </div>
          <div>
            <Button variant="outline" className="w-full">
              <FcGoogle />
              Sign in with Google
            </Button>
          </div>
          <p className="text-small text-default-500 my-5">
            Don't have an account?{" "}
            <Link
              href="/authentication/admin/signup"
              size="sm"
              className="font-semibold text-primary underline"
            >
              Sign up
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
}
