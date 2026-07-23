import { Suspense } from 'react';
import { UsuariosTable } from '@/components/features/admin/UsuariosTable';
import { MOCK_USERS, paginateUsers } from '@/lib/mocks/usuarios';

type SearchParams = Promise<{
  role?: string;
  page?: string;
}>;

export default async function AdminUsuariosPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const page = Number.parseInt(params.page ?? '1', 10);
  const role = params.role ?? 'TODOS';

  const data = paginateUsers(MOCK_USERS, {
    role,
    page: Number.isFinite(page) && page > 0 ? page : 1,
    limit: 10,
  });

  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-muted-foreground">
          Cargando usuarios…
        </div>
      }
    >
      <UsuariosTable data={data} />
    </Suspense>
  );
}
