"use client";
import { useState } from "react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

type LoginData = {
  email: string;
  password: string;
};

const LoginComponent = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>();

  const onSubmit = async (data: LoginData) => {
    setLoading(true);
    const res = await signIn("credentials", {
      redirect: false,
      email: data.email,
      password: data.password,
      callbackUrl: "/", 
    });

    if (res?.error) {
      toast.warning(res.error);
      setLoading(false);
    } else if (res?.ok && res?.url) {
      toast.success("Login successful");
      router.replace(res.url); 
    } else {
      setLoading(false);
      toast.error("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card>
        <CardHeader>
          <CardTitle>Sign In</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-3">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <span className="text-red-800 text-sm">Email is required</span>
            )}
          </div>
          <div className="grid gap-3">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <span className="text-red-800 text-sm">
                Password is required
              </span>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              "Sign In"
            )}
          </Button>

          <div className="flex items-center space-x-1.5">
            <div className="h-0.5 w-full bg-gray-300"></div>
            <span className="text-center text-gray-400">OR</span>
            <div className="h-0.5 w-full bg-gray-300"></div>
          </div>

          <div className="grid gap-3">
            <Button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/" })}
              variant="outline"
              className="w-full"
            >
              <img
                className="w-6 h-6 mr-2"
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                loading="lazy"
                alt="google logo"
              />
              Sign in with Google
            </Button>
          </div>
        </CardContent>
        <CardFooter />
      </Card>
    </form>
  );
};

export default LoginComponent;
