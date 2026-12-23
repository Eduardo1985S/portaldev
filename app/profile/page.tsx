import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ProfileForm from './ProfileForm';
import PendingRequests from './PendingRequests';
import RegisteredUsers from './RegisteredUsers';
import SupabaseFreeCard from './SupabaseFreeCard';

export default async function ProfilePage() {
  const session = await getSession();
  if (!session?.user) redirect('/login');

  const isProfessor =
    session.user.role === 'professor' && session.user.status === 'aprovado';

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ProfileForm />
      {isProfessor && <PendingRequests />}
      {isProfessor && <RegisteredUsers currentUserId={session.user.id} />}
      {isProfessor && <SupabaseFreeCard />}
    </main>
  );
}
