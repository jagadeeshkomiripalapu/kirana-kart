import { insforge } from './insforgeClient';
import { UserRole, User } from './types';

export async function registerUserBackend(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
  city?: string;
  pincode?: string;
}): Promise<User> {
  const { data, error } = await insforge.auth.signUp({
    email: input.email,
    password: input.password,
    name: input.name
  });

  if (error) {
    console.error('[InsForge] signUp error', error);
    throw error;
  }

  const userId = data?.user?.id;
  if (!userId) {
    console.warn(
      '[InsForge] signUp returned no user id (likely email verification flow)',
      data
    );
    // signal to UI that signup likely succeeded but requires verification
    throw new Error('SIGNUP_REQUIRE_VERIFICATION');
  }

  // create profile row
  const { error: profileError } = await insforge.database.from('profiles').insert([
    {
      id: userId,
      name: input.name,
      phone: input.phone,
      role: 'user'
    }
  ]);
  if (profileError) throw profileError;

  const today = new Date().toLocaleDateString();

  return {
    id: userId,
    name: input.name,
    email: input.email,
    phone: input.phone,
    city: input.city,
    pincode: input.pincode,
    role: UserRole.USER,
    signupDate: today
  };
}

export async function loginUserBackend(email: string, password: string): Promise<User> {
  const { data, error } = await insforge.auth.signInWithPassword({ email, password });
  if (error) throw error;

  const authUser = data?.user;
  if (!authUser) {
    throw new Error('Login failed');
  }

  // load profile to get role, phone
  const { data: profile, error: profileError } = await insforge.database
    .from('profiles')
    .select('id, name, phone, role')
    .eq('id', authUser.id)
    .maybeSingle();

  if (profileError) throw profileError;

  const today = new Date().toLocaleDateString();

  return {
    id: authUser.id,
    name: profile?.name || authUser.email,
    email: authUser.email,
    phone: profile?.phone || '',
    role:
      profile?.role === 'admin'
        ? UserRole.ADMIN
        : profile?.role === 'partner'
        ? UserRole.PARTNER
        : UserRole.USER,
    signupDate: today
  };
}

