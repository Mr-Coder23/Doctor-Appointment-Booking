import React, { useState } from 'react';

const Login = () => {
  const [mode, setMode] = useState('Sign Up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...(mode === 'Sign Up' && { name }),
      email,
      password,
    };

    console.log(`${mode} form submitted`, payload);

    // Future: Send to backend API based on mode
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="min-h-screen flex items-center justify-center bg-gray-100 px-4"
    >
      <div className="flex flex-col gap-4 items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-700 text-sm shadow-xl bg-white">
        <h2 className="text-2xl font-semibold text-blue-700">
          {mode === 'Sign Up' ? 'Create Account' : 'Login'}
        </h2>
        <p className="text-gray-500">
          Please {mode === 'Sign Up' ? 'sign up' : 'login'} to book an appointment.
        </p>

        {mode === 'Sign Up' && (
          <div className="w-full">
            <label className="block mb-1 font-medium text-gray-600">Full Name</label>
            <input
              className="border border-zinc-300 rounded w-full p-2 focus:outline-none focus:ring focus:border-blue-400"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="w-full">
          <label className="block mb-1 font-medium text-gray-600">Email</label>
          <input
            className="border border-zinc-300 rounded w-full p-2 focus:outline-none focus:ring focus:border-blue-400"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="w-full">
          <label className="block mb-1 font-medium text-gray-600">Password</label>
          <input
            className="border border-zinc-300 rounded w-full p-2 focus:outline-none focus:ring focus:border-blue-400"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="mt-3 w-full bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700 transition"
        >
          {mode === 'Sign Up' ? 'Create Account' : 'Login'}
        </button>

        <p className="text-sm mt-2 text-center w-full">
          {mode === 'Sign Up' ? 'Already have an account?' : "Don't have an account?"}
          <span
            className="text-blue-600 cursor-pointer ml-1 underline"
            onClick={() => setMode(mode === 'Sign Up' ? 'Login' : 'Sign Up')}
          >
            {mode === 'Sign Up' ? 'Login' : 'Sign Up'}
          </span>
        </p>
      </div>
    </form>
  );
};

export default Login;
