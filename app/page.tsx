import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default function RootPage() {
  const token = cookies().get('dpp_token')?.value;
  redirect(token ? '/dashboard' : '/login');
}
