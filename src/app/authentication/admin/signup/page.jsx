"use client";
import { authClient } from "@/lib/auth-client";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaHandPointRight } from "react-icons/fa";
import { toast } from "react-toastify";

export default function SignUpPage() {
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Form Data:", data);
    const { data: res, error } = await authClient.signUp.email({
      name: data.name, // required
      email: data.email, // required
      password: data.password, // required

      callbackURL: "/authentication/admin/login",
    });
    console.log("Sign Up Response:", res, "Error:", error);
    if (res) {
      router.push("/authentication/admin/login");
      toast.success("Sign up successful! ");
    } else {
      toast.error("Sign up failed. Please try again.");
      return;
    }
  };

  return (
    <div className="min-h-calc(100vh-64px)">
      <div className=" max-w-96 mx-auto border p-4 rounded-lg shadow-lg my-20">
        <Form className="w-full max-w-96" onSubmit={onSubmit}>
          <Fieldset>
            <Fieldset.Legend>Sign up</Fieldset.Legend>
            <Description>Create a new account.</Description>
            <FieldGroup>
              <TextField
                isRequired
                name="name"
                validate={(value) => {
                  if (value.length < 3) {
                    return "Name must be at least 3 characters";
                  }
                  return null;
                }}
              >
                <Label>Name</Label>
                <Input placeholder="John Doe" />
                <FieldError />
              </TextField>
              <TextField isRequired name="email" type="email">
                <Label>Email</Label>
                <Input placeholder="john@example.com" />
                <FieldError />
              </TextField>
              <TextField isRequired name="password" type="password">
                <Label>Password</Label>
                <Input placeholder="Enter your password" />
                <Description>
                  Must be at least 8 characters with 1 uppercase and 1 number
                </Description>
                <FieldError />
              </TextField>
            </FieldGroup>
            <Fieldset.Actions>
              <Button type="submit" className="w-full">
                <FaHandPointRight />
                Sign up
              </Button>
            </Fieldset.Actions>
          </Fieldset>
          <p className="text-small text-default-500 my-5">
            Already have an account?{" "}
            <Link
              href="/authentication/admin/login"
              size="sm"
              className="font-semibold text-primary underline"
            >
              Login
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
}
