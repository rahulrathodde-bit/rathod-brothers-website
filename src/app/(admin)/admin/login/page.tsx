import { redirect } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { currentUser } from '@/lib/auth';
import { login } from '../actions';
import { Form } from '../Form';

export default async function Login() {
  if (await currentUser()) redirect('/admin');
  return (
    <main className="grid min-h-dvh place-items-center bg-navy p-5">
      <div className="w-full max-w-md bg-white p-8">
        <Logo name="Rathod Brothers" />
        <h1 className="mb-6 mt-8 text-3xl">Sign in to the dashboard</h1>
        <Form action={login} submit="Sign in">
          <label className="block font-semibold">Email<input className="field mt-1 font-normal" type="email" name="email" autoComplete="username" required /></label>
          <label className="block font-semibold">Password<input className="field mt-1 font-normal" type="password" name="password" autoComplete="current-password" required /></label>
        </Form>
      </div>
    </main>
  );
}
