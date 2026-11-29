import { useCallback, useEffect, useState } from 'react';
import 'katex/dist/katex.min.css';
import './App.css';
import './AdminDashboard.css';
import { ActivityPanel } from './components/ActivityPanel';
import { AdminDashboard } from './components/AdminDashboard';
import { AppHeader } from './components/AppHeader';
import { LearningProgress, StudentPathway } from './components/StudentPathway';
import type { Pathway, Student } from './types/learning';

const API = '/api';

// Coordinates API requests, active-user persistence, and the student/admin page composition.
function App() {
  const [users, setUsers] = useState<Student[]>([]);
  const [userId, setUserId] = useState(() => {
    const saved = Number(window.localStorage.getItem('learning-user-id'));
    return saved === 1 || saved === 2 || saved === 3 ? saved : 1;
  });
  const [data, setData] = useState<Pathway | null>(null);
  const [selected, setSelected] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    const response = await fetch(`${API}/progress/${userId}`);
    if (!response.ok) throw new Error('No se pudo cargar tu ruta de aprendizaje.');
    const pathway = await response.json() as Pathway;
    if (Number(window.localStorage.getItem('learning-user-id') ?? 1) === userId) setData(pathway);
  }, [userId]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`${API}/users`).then(response => {
        if (!response.ok) throw new Error('No se pudo cargar la lista de estudiantes.');
        return response.json() as Promise<Student[]>;
      }),
      userId === 3 ? Promise.resolve(null) : refresh(),
    ]).then(([students]) => {
      if (active) setUsers(students);
    }).catch(reason => {
      if (active) setError(reason instanceof Error ? reason.message : 'No se pudo conectar con el servidor.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [refresh, userId]);

  function changeUser(value: string) {
    const nextUserId = Number(value);
    if (![1, 2, 3].includes(nextUserId)) return;
    window.localStorage.setItem('learning-user-id', String(nextUserId));
    setData(null);
    setSelected('');
    setFeedback('');
    setError('');
    setLoading(true);
    setUserId(nextUserId);
  }

  async function send(path: 'attempts' | 'theory/consult', body?: object) {
    setLoading(true);
    setError('');
    try {
      const payload = path === 'attempts'
        ? { ...body, userId, activityId: data?.activity?.id }
        : { ...body, userId };
      const response = await fetch(`${API}/${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { error?: string; feedback?: string };
      if (!response.ok) throw new Error(result.error ?? 'Ocurrió un error.');
      setSelected('');
      setFeedback(result.feedback === 'correct'
        ? '¡Muy bien! Respuesta correcta.'
        : result.feedback === 'incorrect'
          ? 'No es correcto. Revisemos la explicación y vuelve a intentarlo.'
          : result.feedback === 'theory_required'
            ? 'Aún no. Repasa la teoría antes de volver a intentarlo.'
            : '');
      await refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Ocurrió un error.');
    } finally {
      setLoading(false);
    }
  }

  if (loading && !data && userId !== 3) {
    return <main className="shell"><p className="loading">Preparando tu espacio de aprendizaje…</p></main>;
  }

  return <main className="shell">
    <AppHeader users={users} userId={userId} onUserChange={changeUser} />
    {userId === 3
      ? <AdminDashboard adminId={userId} students={users} />
      : data && <>
        <LearningProgress data={data} />
        <div className="layout">
          <StudentPathway data={data} />
          <ActivityPanel
            data={data}
            selected={selected}
            feedback={feedback}
            error={error}
            loading={loading}
            onSelect={optionId => { setSelected(optionId); setFeedback(''); }}
            onAnswer={() => send('attempts', { optionId: selected })}
            onConsultTheory={() => send('theory/consult')}
            onRetry={() => refresh().catch(reason => setError(reason instanceof Error ? reason.message : 'No se pudo conectar con el servidor.'))}
          />
        </div>
      </>}
    <footer><span>ÁLGEBRA <span className="brand-dot">.</span> · APRENDER, A TU RITMO</span><span>UN PASO A LA VEZ <span className="spark">✳</span></span></footer>
  </main>;
}

export default App;
