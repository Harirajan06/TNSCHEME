import { supabase } from './supabaseClient';

// Sign in with email and password
export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
};

// Sign up + save profile to users_profile table
export const signUp = async ({ email, password, name, age, gender, income, district }) => {
  // 1. Create the auth user
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;

  const user = data.user;
  if (!user) throw new Error('Signup failed — no user returned.');

  // 2. Insert profile row
  const { error: profileError } = await supabase.from('users_profile').insert({
    id: user.id,
    name,
    age: parseInt(age, 10),
    gender,
    email,
    income,
    district,
  });
  if (profileError) throw profileError;

  return data;
};

// Sign out
export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// Get current session
export const getSession = async () => {
  const { data } = await supabase.auth.getSession();
  return data.session;
};
