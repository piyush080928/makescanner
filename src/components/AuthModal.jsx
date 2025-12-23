import React, { useState } from "react";
import wall from "../assets/wall 4.png";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

function AuthModal({ close, onLogin, onSignup }) {
  const [isLogin, setIsLogin] = useState(true);

  // -------------------------
  // YUP SCHEMAS
  // -------------------------
  const loginSchema = Yup.object().shape({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
  });

  const signupSchema = Yup.object().shape({
    name: Yup.string().required("Full Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
    confirmPassword: Yup.string()
      .required("Confirm Password is required")
      .oneOf([Yup.ref("password"), null], "Passwords must match"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(isLogin ? loginSchema : signupSchema),
  });

  const simpleHash = (str) => {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = (h << 5) - h + str.charCodeAt(i);
      h |= 0;
    }
    return String(Math.abs(h));
  };

  // -------------------------
  // LOGIN
  // -------------------------
  const onSubmitLogin = (data) => {
    const { email, password } = data;

    const usersRaw = localStorage.getItem("qr-users");
    const users = usersRaw ? JSON.parse(usersRaw) : [];

    const hashed = simpleHash(password);
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.passwordHash === hashed
    );

    if (!found) {
      alert("Invalid credentials!");
      return;
    }

    onLogin({ name: found.name, email: found.email });
    reset();
  };

  // -------------------------
  // SIGNUP
  // -------------------------
  const onSubmitSignup = (data) => {
    const { name, email, password } = data;

    const usersRaw = localStorage.getItem("qr-users");
    const users = usersRaw ? JSON.parse(usersRaw) : [];

    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (exists) {
      alert("Email already registered. Please login.");
      return;
    }

    const newUser = {
      name,
      email,
      passwordHash: simpleHash(password),
    };

    if (onSignup) {
      onSignup(newUser);
    } else {
      users.push(newUser);
      localStorage.setItem("qr-users", JSON.stringify(users));
      onLogin({ name, email });
    }

    reset();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40">

      <div className="flex w-full max-w-[95%] sm:max-w-md md:max-w-lg lg:max-w-4xl mx-auto overflow-hidden bg-sky-200 rounded-xl shadow-lg">

        {/* LEFT IMAGE - ONLY LARGE SCREENS */}
        <div className="hidden lg:block lg:w-1/2">
          <img src={wall} className="h-full w-full object-cover" alt="" />
        </div>

        {/* RIGHT FORM */}
        <div className="w-full px-5 sm:px-7 py-8 md:px-10 lg:w-1/2">

          {/* CLOSE BUTTON */}
          <div className="flex justify-end">
            <button onClick={close} className="text-gray-700 hover:text-gray-900 text-sm">
              Close
            </button>
          </div>

          {/* TITLE */}
          <p className="mt-2 text-xl font-semibold text-center text-gray-700">
            {isLogin ? "Welcome Back!" : "Create Your Account"}
          </p>

          <div className="flex items-center justify-between mt-4">
            <span className="w-1/5 border-b"></span>
            <span className="text-xs text-gray-500 uppercase">
              {isLogin ? "Login With Email" : "Sign Up With Email"}
            </span>
            <span className="w-1/5 border-b"></span>
          </div>

          {/* FORM */}
          <form
            className="mt-4"
            onSubmit={handleSubmit(isLogin ? onSubmitLogin : onSubmitSignup)}
          >

            {/* SIGNUP NAME */}
            {!isLogin && (
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input
                  {...register("name")}
                  type="text"
                  className="w-full px-4 py-2 bg-white border rounded-lg mt-1"
                />
                {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
              </div>
            )}

            {/* EMAIL */}
            <div className="mt-4">
              <label className="text-sm font-medium text-gray-700">Email Address</label>
              <input
                {...register("email")}
                type="email"
                className="w-full px-4 py-2 bg-white border rounded-lg mt-1"
              />
              {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
            </div>

            {/* PASSWORD */}
            <div className="mt-4">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input
                {...register("password")}
                type="password"
                className="w-full px-4 py-2 bg-white border rounded-lg mt-1"
              />
              {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}
            </div>

            {/* CONFIRM PASSWORD */}
            {!isLogin && (
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700">Confirm Password</label>
                <input
                  {...register("confirmPassword")}
                  type="password"
                  className="w-full px-4 py-2 bg-white border rounded-lg mt-1"
                />
                {errors.confirmPassword && (
                  <p className="text-red-600 text-sm">{errors.confirmPassword.message}</p>
                )}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full py-3 mt-6 text-white bg-gray-800 rounded-lg hover:bg-gray-700"
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>

          </form>

          {/* SWITCH LOGIN ⬌ SIGNUP */}
          <div className="flex items-center justify-between mt-5">
            <span className="w-1/5 border-b"></span>

            <button
              onClick={() => { setIsLogin(!isLogin); reset(); }}
              className="text-xs text-gray-600 uppercase hover:underline"
            >
              {isLogin ? "or Sign Up" : "or Login"}
            </button>

            <span className="w-1/5 border-b"></span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AuthModal;
