import { CrearUsuarioForm } from '@/components/features/admin/CrearUsuarioForm';
import { MOCK_TEMAS } from '@/lib/mocks/usuarios';

export default function AdminNuevoUsuarioPage() {
  return <CrearUsuarioForm temas={MOCK_TEMAS} />;
}
