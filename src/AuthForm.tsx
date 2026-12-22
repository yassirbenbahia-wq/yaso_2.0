import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { supabase } from './supabase';
import { useTheme } from './theme';
import { Button, Input, Note, Screen } from './ui';

type Mode = 'login' | 'signup' | 'forgot';
const email = z.string().trim().email('Enter a valid email address');
const schemas = {
  login: z.object({ email, password: z.string().min(1, 'Enter your password') }),
  signup: z.object({ email, password: z.string().min(8, 'Use at least 8 characters') }),
  forgot: z.object({ email, password: z.string() }),
};
const titles = { login: 'Log in', signup: 'Create account', forgot: 'Reset password' };

export function AuthForm({ mode }: { mode: Mode }) {
  const { c } = useTheme();
  const [message, setMessage] = useState('');
  const { control, handleSubmit, formState: { errors, isSubmitting } } =
    useForm({ resolver: zodResolver(schemas[mode]), defaultValues: { email: '', password: '' } });

  const submit = handleSubmit(async v => {
    if (!supabase) return setMessage('Accounts are not connected yet. Add your Supabase keys to .env.');
    setMessage('');
    try {
      const { error } = mode === 'login' ? await supabase.auth.signInWithPassword(v)
        : mode === 'signup' ? await supabase.auth.signUp(v)
        : await supabase.auth.resetPasswordForEmail(v.email);
      setMessage(error ? error.message : mode === 'login' ? 'Logged in.' : 'Check your email to continue.');
    } catch {
      setMessage('Network error. Check your connection and try again.');
    }
  });

  return (
    <Screen title={titles[mode]}>
      {(mode === 'forgot' ? ['email'] as const : ['email', 'password'] as const).map(name => (
        <Controller key={name} control={control} name={name} render={({ field }) => (
          <Input label={name === 'email' ? 'Email' : 'Password'} value={field.value} onChangeText={field.onChange} onBlur={field.onBlur}
            secureTextEntry={name === 'password'} keyboardType={name === 'email' ? 'email-address' : 'default'} error={errors[name]?.message} />
        )} />
      ))}
      <Button label={titles[mode]} onPress={submit} busy={isSubmitting} />
      {message ? <Note>{message}</Note> : null}
      {mode === 'login' && <Link href="/forgot-password" style={{ color: c.accent }}>Forgot password?</Link>}
    </Screen>
  );
}
