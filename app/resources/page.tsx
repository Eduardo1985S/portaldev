import { getSession } from '@/lib/auth';
import ResourceList from './ResourceList';

export default async function ResourceListPage() {
  const session = await getSession();
  const userRole = session?.user?.role || null;

  return <ResourceList userRole={userRole} />;
}
