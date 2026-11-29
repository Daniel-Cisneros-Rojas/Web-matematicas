import type { Student } from '../types/learning';

// Shows the brand and allows switching between seeded student and admin profiles.
export function AppHeader({ users, userId, onUserChange }: {
  users: Student[];
  userId: number;
  onUserChange: (value: string) => void;
}) {
  return <header className="topbar">
    <a className="brand" href="#" aria-label="Álgebra, inicio"><span className="brand-icon">∑</span> álgebra<span className="brand-dot">.</span></a>
    <span className="top-label">TU ESPACIO DE APRENDIZAJE</span>
    <label className="student-select-label">Estudiante actual
      <select className="student-select" value={userId} onChange={event => onUserChange(event.target.value)} aria-label="Estudiante actual">
        {users.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
      </select>
    </label>
  </header>;
}
