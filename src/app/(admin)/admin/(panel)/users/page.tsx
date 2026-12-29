import { requireUser, type User } from '@/lib/auth';
import { q } from '@/lib/db';
import { addUser, removeUser } from '../../actions';
import { Form } from '../../Form';

export default async function Users() {
  const me = await requireUser('admin');
  const users = await q<User>('select id, email, name, role from users order by created_at');
  return (
    <>
      <h1 className="text-4xl">Users</h1>
      <p className="mt-3 max-w-2xl">Editors can answer enquiries and change website content. Administrators can also change settings, manage users and delete enquiries.</p>
      <ul className="mt-7 max-w-3xl bg-white">
        {users.map((u) => <li key={u.id} className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-4"><span className="min-w-0 break-words"><b className="text-navy">{u.name}</b>, {u.role === 'admin' ? 'administrator' : 'editor'}<br />{u.email}</span>{u.id === me.id ? <span>You</span> : <details><summary className="cursor-pointer underline">Remove</summary><form action={removeUser} className="mt-2"><input type="hidden" name="id" value={u.id} /><button className="btn bg-error text-white">Remove {u.name}</button></form></details>}</li>)}
      </ul>
      <section className="mt-6 max-w-3xl bg-white p-6">
        <h2 className="mb-5 text-2xl">Add a user</h2>
        <Form action={addUser} submit="Add user">
          <label className="block font-semibold">Name<input name="name" className="field mt-1 font-normal" /></label>
          <label className="block font-semibold">Email<input name="email" type="email" className="field mt-1 font-normal" /></label>
          <label className="block font-semibold">Role<select name="role" className="field mt-1 font-normal"><option value="editor">Editor</option><option value="admin">Administrator</option></select></label>
          <label className="block font-semibold">First password<input name="password" type="password" autoComplete="new-password" className="field mt-1 font-normal" /><span className="mt-1 block font-normal">At least 12 characters</span></label>
        </Form>
      </section>
    </>
  );
}
