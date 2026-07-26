'use client';

import {
  MessageSquare,
  X,
  Mail,
  Lock,
  GitFork,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// 1. Define the validation schema using Zod
const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Infer the TypeScript type from the schema
type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginModal = ({
  isOpen,
  onClose,
  onSwitchToSignUp,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignUp: () => void;
}) => {
  // 2. Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // 3. Define the submit handler
  const onSubmit = (data: LoginFormValues) => {
    console.log("Form submitted successfully:", data);
    // You can add your authentication logic here
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ease-out ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        className={`relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 ease-out transform ${
          isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-8"
        }`}
      >
        {/* Header styling line */}
        <div className="h-2 w-full bg-linear-to-r from-indigo-500 to-violet-600" />

        <div className="p-8">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
              <MessageSquare className="text-indigo-600" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-slate-500 text-sm mt-2">
              Enter your details to sign in to NexusChat
            </p>
          </div>

          {/* 4. Connect the form to handleSubmit */}
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
                />
                {/* 5. Register the email input */}
                <input
                  type="email"
                  placeholder="name@company.com"
                  {...register("email")}
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl focus:bg-white outline-none transition text-sm text-slate-900 ${
                    errors.email 
                      ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200" 
                      : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                  }`}
                />
              </div>
              {/* 6. Display email errors */}
              {errors.email && (
                <p className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>
              )}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
                />
                {/* 7. Register the password input */}
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl focus:bg-white outline-none transition text-sm text-slate-900 ${
                    errors.password 
                      ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200" 
                      : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                  }`}
                />
              </div>
              {/* 8. Display password errors */}
              {errors.password && (
                <p className="text-red-500 text-xs mt-1.5">{errors.password.message}</p>
              )}
            </div>

            <button 
              type="submit" 
              className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium transition-colors shadow-sm mt-2"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-500 text-xs font-medium uppercase tracking-wide">
                Or continue with
              </span>
            </div>
          </div>

          <button className="mt-6 w-full py-2.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-medium transition-colors shadow-sm flex items-center justify-center gap-2">
            <GitFork size={18} />
            GitHub
          </button>

          <p className="text-center text-sm text-slate-500 mt-6">
            Don't have an account?{" "}
            <button
              onClick={onSwitchToSignUp}
              className="font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};