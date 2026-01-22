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
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { ENDPOINTS } from "@/lib/constants.ts";
import { api } from "@/helpers/api.ts";
import { toast } from 'react-toastify';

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

const SignUpPage = ({ setAuthPage }: { setAuthPage: (authPage: "login" | "signup") => void }) => {
  const [isLoading, setIsLoading] = useState(false);
  const signUpFormComponent = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleSignUp = async (data: SignUpFormValues) => {
    setIsLoading(true);
    const requestData = {
      name: data.name,
      email: data.email,
      password: data.password,
    };
   try {
    const response = await api({
      method: 'POST',
      url: ENDPOINTS.SIGNUP,
      body: requestData,
    });
    console.log(response);
  } catch (error) {
    toast.error("Something went wrong! Please try again.");
  } finally {
    setIsLoading(false);
  }
  };
  return (
    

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
                onClick={() => setAuthPage("login")}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      
    </div>
  );
};

export default SignUpPage;
