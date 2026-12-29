import { requireUser } from '@/lib/auth';
import { changePassword } from '../../actions';
import { Form } from '../../Form';

export default async function Account() {
  const u = await requireUser();
  return (
    <>
      <h1 className="text-4xl">My password</h1>
      <p className="mt-3">Signed in as {u.email}</p>
      <div className="mt-7 max-w-xl bg-white p-6"><Form action={changePassword} submit="Change password">
        {([['current', 'Current password', 'current-password'], ['next', 'New password, at least 12 characters', 'new-password'], ['again', 'New password again', 'new-password']] as const).map(([k, l, a]) => <label key={k} className="block font-semibold">{l}<input name={k} type="password" autoComplete={a} className="field mt-1 font-normal" /></label>)}
      </Form></div>
    </>
  );
}
