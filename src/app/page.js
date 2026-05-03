// app/page.js
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('11111111');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const DUMMY_USERNAME = 'admin';
  const DUMMY_PASSWORD = '11111111';

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      if (username === DUMMY_USERNAME && password === DUMMY_PASSWORD) {
        router.push('/dashboard');
      } else {
        setError('Invalid username or password. Please try again.');
        setPassword('');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-md">
          <div className="p-8">
            <div className="mb-8 text-center">
              <div className="w-16 h-16 bg-blue-600 flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11v0m0 0a2 2 0 012 2v3a2 2 0 01-2 2H9.5a2 2 0 01-2-2v-3a2 2 0 012-2H12z" />
                </svg>
              </div>
              <h1 className="text-2xl font-semibold text-gray-900">Ministry of Health</h1>
              <p className="text-sm text-gray-600 mt-1">Secure Access Portal</p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <div className="h-px w-12 bg-blue-600 mb-4"></div>
              <h2 className="text-xl font-medium text-gray-900 mb-1">Sign in</h2>
              <p className="text-sm text-gray-600 mb-6">Enter your credentials to access the dashboard</p>

              <form onSubmit={handleLogin}>
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-red-700">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mb-4">
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-blue-500"
                    placeholder="Enter your username"
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-blue-500"
                    placeholder="Enter your password"
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className="flex items-center justify-between mb-6">
                  <label className="flex items-center">
                    <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300" />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-blue-600 hover:text-blue-700" onClick={(e) => {
                    e.preventDefault();
                    setError('Password reset is not available in this demo.');
                  }}>
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Signing in...' : 'Sign in'}
                </button>

                <div className="mt-6 p-4 bg-gray-50 border border-gray-200">
                  <p className="text-sm font-medium text-gray-800 mb-1">Demo Credentials</p>
                  <p className="text-xs text-gray-600">
                    Username: <span className="font-mono">admin</span>
                    <br />
                    Password: <span className="font-mono">11111111</span>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-xs text-gray-500">© 2024 Ministry of Health. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}