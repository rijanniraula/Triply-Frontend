import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useSignUpMutation } from "../../app/Services/authAPI.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const signUpFormSchema = z
  .object({
    name: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpFormValues = z.infer<typeof signUpFormSchema>;

const SignUpPage = () => {
  const [showSignUp, setShowSignUp] = useState(false);
  const navigate = useNavigate();
  const signUpFormComponent = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const [
    signUp,
    { data: signUpData, isLoading, isSuccess, isError, error: signUpError },
  ] = useSignUpMutation();

  const handleSignUp = (data: SignUpFormValues) => {
    const requestData = {
      name: data.name,
      email: data.email,
      password: data.password,
    };
    signUp(requestData).then((res: any) => {
      if (isSuccess) {
        console.log(res);
        localStorage.setItem("authToken", signUpData.token);
        navigate("/dashboard");
      }
      if (isError) {
        console.log(signUpError);
      }
    });
  };
  return (
    <div className="relative lg:flex flex-row-reverse items-center justify-between p-4 h-full">
      <div
        className={`relative bg-white h-full lg:w-1/2 shadow-2xl overflow-hidden rounded-xl 
              transform transition-transform duration-700 ease-in-out
              ${showSignUp ? "translate-x-full" : "translate-x-0"}`}
      >
        <img
          src="/login-bg-2.jpg"
          alt="logo"
          className="w-full h-full object-cover"
        />
        <a
          href="/"
          className="absolute top-4 left-4 flex items-center gap-2 text-white hover:text-gray-700 transition-colors"
        >
          <h1 className="text-2xl font-bold">Triply</h1>
        </a>
      </div>

      <div className="flex flex-col items-center mx-auto rounded-xl lg:w-1/2 max-lg:px-8 max-lg:py-8 max-lg:w-max max-lg:bg-white max-lg:absolute max-lg:h-min max-lg:top-[50%] max-lg:left-0 max-lg:right-0 max-lg:bottom-0 max-lg:translate-y-[-50%]">
        <div>
          <div className="mb-8 space-y-3 max-lg:text-center">
            <h1 className="text-3xl font-bold">Welcome!</h1>
            <p className="text-sm text-gray-500">
              Enter your details to sign up and start your journey
            </p>
          </div>
          <div className="flex flex-col justify-center gap-6">
            <Form {...signUpFormComponent}>
              <form
                className="space-y-5"
                onSubmit={signUpFormComponent.handleSubmit(handleSignUp)}
              >
                <FormField
                  control={signUpFormComponent.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="w-full lg:w-92">
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Enter your name"
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          className="border border-gray-400"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signUpFormComponent.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="w-full lg:w-92">
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Enter your email"
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          className="border border-gray-400"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signUpFormComponent.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="w-full lg:w-92">
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="password"
                          placeholder="Enter your password"
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          className="border border-gray-400"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signUpFormComponent.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem className="w-full lg:w-92">
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="password"
                          placeholder="Confirm your password"
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          className="border border-gray-400"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="gradient-emerald w-full">
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Sign Up
                </Button>
              </form>
            </Form>
            <div className="text-xs">
              <span className="">Already have an account?</span>{" "}
              <button
                className="text-primary cursor-pointer"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
