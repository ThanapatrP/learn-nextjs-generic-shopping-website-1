"use client";

import Link from "next/link";
import React, { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleOnUsernameChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setUsername(event.target.value);
  };

  const handleOnPasswordChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setPassword(event.target.value);
  };

  const handleLogin = () => {};

  return (
    <>
      <div className="flex-col justify-center m-auto p-5 w-fit bg-gray-100 rounded-xl">
        <h2 className="w-fit text-center text-blue-500 font-bold text-3xl">
          Login
        </h2>
        <input
          className="block mt-5 p-2 bg-gray-300 text-blue-700 text-xl rounded-xl"
          type="text"
          placeholder="Username"
          onChange={handleOnUsernameChange}
        />
        <input
          className="block mt-5 p-2 bg-gray-300 text-blue-700 text-xl rounded-xl"
          type="password"
          placeholder="********"
          onChange={handleOnPasswordChange}
        />

        <button
          className="mx-auto mt-5 bg-blue-500 text-white p-2 rounded-xl cursor-pointer hover:bg-blue-400"
          onClick={handleLogin}
        >
          Login
        </button>

        <p className="text-black mt-3">
          Doesn't have account yet?{" "}
          <Link href="/register" className="font-bold text-blue-500 underline">
            Register
          </Link>
        </p>
      </div>
    </>
  );
}
