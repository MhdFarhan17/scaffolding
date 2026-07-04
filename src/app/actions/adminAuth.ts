'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const ADMIN_USERNAME = 'adminscaff';
const ADMIN_PASSWORD = 'haimin123';
const COOKIE_NAME = 'scaffoldpro_admin_session';

export async function loginAdmin(formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    // Set a secure cookie that expires in 1 day
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });
    
    return { success: true };
  }

  return { success: false, error: 'Invalid username or password' };
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  redirect('/id/admin/login');
}

export async function checkAuth() {
  const cookieStore = await cookies();
  return cookieStore.has(COOKIE_NAME);
}
