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
import { useLoginMutation } from "../../app/Services/authAPI.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const loginFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

const LoginPage = () => {
  const [showSignUp, setShowSignUp] = useState(false);
  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState("");

  const loginFormComponent = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [login, { isLoading, isSuccess, isError, error: loginError }] =
    useLoginMutation();

  const handleLogin = (data: LoginFormValues) => {
    login(data)
      .then((res: any) => {
        if (res.data) {
          console.log(res);
          localStorage.setItem("authToken", res.data.token);
          navigate("/dashboard");
        }
        if (isError) {
          toast.error(res.error.data.message);
          setErrorMessage(res.error.data.message);
        }
      })
      .catch((e: any) => {
        console.log(e);
        toast.error(e);
        setErrorMessage(e);
      });
  };
  return (
    <div className="relative lg:flex items-center justify-between p-4 h-full">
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
            <h1 className="text-3xl font-bold">Welcome Back!</h1>
            <p className="text-sm text-gray-500">
              Enter your details to continue
            </p>
          </div>
          {errorMessage && (
            <p className="text-red-500 text-sm my-4 text-center">
              {errorMessage}
            </p>
          )}
          <div className="flex flex-col justify-center gap-6">
            <Form {...loginFormComponent}>
              <form
                className="space-y-5"
                onSubmit={loginFormComponent.handleSubmit(handleLogin)}
              >
                <FormField
                  control={loginFormComponent.control}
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
                <div className="flex flex-col w-full">
                  <FormField
                    control={loginFormComponent.control}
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
                </div>
                <div className="flex justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" />
                    <label>Remember me</label>
                  </div>
                  <a className=" text-dark font-semibold " href="/">
                    Forgot password?
                  </a>
                </div>
                <Button type="submit" className="gradient-emerald w-full">
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Login
                </Button>
              </form>
            </Form>
            <div className="text-xs">
              <span className="">Don't have an account?</span>{" "}
              <button
                className="text-primary cursor-pointer"
                onClick={() => navigate("/signup")}
              >
                Sign up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
