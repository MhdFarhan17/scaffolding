'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAdmin } from '@/app/actions/adminAuth';
import { HardHat, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminLogin({ params }: { params: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Unwrap params conceptually, though not strictly needed for this basic client component
  // if we don't access params.lang, but we do for routing.
  // Actually, we can just grab locale from window.location or assume 'id'.
  const [lang, setLang] = useState('id');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await loginAdmin(formData);

    if (result.success) {
      toast.success('Login successful!');
      // Parse locale from URL
      const currentLang = window.location.pathname.split('/')[1] || 'id';
      router.push(`/${currentLang}/admin`);
    } else {
      toast.error(result.error || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-charcoal-50 dark:bg-charcoal-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-construction-500/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[100px]" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-construction-500 rounded-2xl flex items-center justify-center shadow-lg shadow-construction-500/30 rotate-3">
            <HardHat className="h-10 w-10 text-charcoal-950 -rotate-3" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-charcoal-900 dark:text-white tracking-tight">
          Admin<span className="text-construction-500">Pro</span> Portal
        </h2>
        <p className="mt-2 text-center text-sm text-charcoal-600 dark:text-charcoal-400">
          Sign in to manage your scaffolding operations
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white dark:bg-charcoal-900 py-8 px-4 shadow-2xl shadow-charcoal-900/10 dark:shadow-black/50 sm:rounded-3xl sm:px-10 border border-charcoal-100 dark:border-charcoal-800">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">
                Username
              </label>
              <div className="mt-2">
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  className="appearance-none block w-full px-4 py-3 border border-charcoal-200 dark:border-charcoal-700 rounded-xl shadow-sm placeholder-charcoal-400 focus:outline-none focus:ring-2 focus:ring-construction-500 focus:border-transparent sm:text-sm bg-charcoal-50 dark:bg-charcoal-950 dark:text-white transition-all"
                  placeholder="Enter admin username"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">
                Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="appearance-none block w-full px-4 py-3 border border-charcoal-200 dark:border-charcoal-700 rounded-xl shadow-sm placeholder-charcoal-400 focus:outline-none focus:ring-2 focus:ring-construction-500 focus:border-transparent sm:text-sm bg-charcoal-50 dark:bg-charcoal-950 dark:text-white transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-construction-500 focus:ring-construction-500 border-charcoal-300 rounded bg-charcoal-50 dark:bg-charcoal-950"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-charcoal-900 dark:text-charcoal-300">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-bold text-construction-600 hover:text-construction-500 dark:text-construction-500 dark:hover:text-construction-400">
                  Forgot your password?
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-charcoal-950 bg-construction-500 hover:bg-construction-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-construction-500 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </div>
          </form>
          
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-charcoal-200 dark:border-charcoal-800" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-charcoal-900 text-charcoal-500 dark:text-charcoal-400">
                  Secure Admin Area
                </span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
