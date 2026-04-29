'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // Static credentials
  let role = '';
  if (email === 'owner@demo.com' && password === 'password') {
    role = 'owner';
  } else if (email === 'employee@demo.com' && password === 'password') {
    role = 'employee';
  } else {
    return { error: 'Invalid credentials. Please use the static demo credentials.' };
  }

  // Set HTTP-only cookie
  const cookieStore = await cookies();
  cookieStore.set('auth_role', role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24, // 1 day
  });

  if (role === 'owner') {
    redirect('/owner');
  } else {
    redirect('/employee');
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('auth_role');
  redirect('/signin');
}

export async function getSession() {
  const cookieStore = await cookies();
  const role = cookieStore.get('auth_role')?.value;
  return role ? { role } : null;
}
