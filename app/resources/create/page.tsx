import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import CreateResourceForm from './CreateResourceForm';

export default async function CreateResourcePage() {
  const session = await getSession();

  if (!session?.user || session.user.role !== 'professor') {
    redirect('/resources');
  }

  return <CreateResourceForm />;
}
