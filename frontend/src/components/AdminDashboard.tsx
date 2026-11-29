import { useEffect, useState } from 'react';
import type { Dashboard, Student } from '../types/learning';
import { RichText } from './RichText';

// Loads an individual student's analytics and renders progress metrics with the audit history.
export function AdminDashboard({ adminId, students }: { adminId: number; students: Student[] }) {
  const [studentId, setStudentId] = useState(() => {
    const saved = Number(window.localStorage.getItem('dashboard-student-id'));
    return saved === 2 ? 2 : 1;
  });
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/dashboard/${studentId}?adminId=${adminId}`)
      .then(async response => {
        const result = await response.json() as Dashboard & { error?: string };
        if (!response.ok) throw new Error(result.error ?? 'No se pudo cargar el dashboard.');
        return result;
      })
      .then(result => { if (active) { setDashboard(result); setError(''); } })
      .catch(reason => { if (active) setError(reason instanceof Error ? reason.message : 'Error al cargar analítica.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [adminId, studentId]);

  const studentOptions = students.filter(student => student.role === 'STUDENT');
  function selectStudent(value: string) {
    const nextStudentId = Number(value);
    setLoading(true);
    setStudentId(nextStudentId);
    window.localStorage.setItem('dashboard-student-id', String(nextStudentId));
  }

  return <section className="dashboard">
    <div className="dashboard-heading">
      <div><span className="section-kicker">PANEL DE ADMINISTRACIÓN</span><h2>Progreso de aprendizaje</h2><p>Consulta el avance y la actividad de cada estudiante.</p></div>
      <label className="dashboard-filter">ESTUDIANTE
        <select className="student-select" value={studentId} onChange={event => selectStudent(event.target.value)}>
          {studentOptions.map(student => <option key={student.id} value={student.id}>{student.name}</option>)}
        </select>
      </label>
    </div>
    {error && <div className="error-banner" role="alert">{error}</div>}
    {loading && !dashboard ? <p className="dashboard-empty">Cargando analítica…</p> : dashboard && <>
      <div className="dashboard-metrics">
        <article className="metric-card progress-metric"><span className="section-kicker">PROGRESO DEL TEMARIO</span><strong>{dashboard.progress.percent}%</strong><div className="progress-track"><span style={{ width: `${dashboard.progress.percent}%` }} /></div><span className="metric-caption">{dashboard.progress.completedTopics} de {dashboard.progress.totalTopics} temas completados</span></article>
        <article className="metric-card"><span className="section-kicker">ESTUDIANTE</span><strong className="metric-text">{dashboard.student.name}</strong><span className="metric-caption">Ruta individual</span></article>
        <article className="metric-card"><span className="section-kicker">ESTADO ACTUAL</span><strong className="metric-text">{dashboard.progress.completed ? 'Completado' : `${dashboard.progress.currentStep} · Tema ${dashboard.progress.currentTopicId}`}</strong><span className="metric-caption">{dashboard.progress.currentTopic ?? 'Ruta finalizada'}</span></article>
      </div>
      <section className="history-card">
        <div className="history-heading"><div><span className="section-kicker">TRAZABILIDAD</span><h3>Historial de intentos</h3></div><span className="history-count">{dashboard.attempts.length} registros</span></div>
        {dashboard.attempts.length === 0 ? <p className="dashboard-empty">Este estudiante todavía no ha realizado intentos.</p> : <div className="table-scroll">
          <table><thead><tr><th>Tema / actividad</th><th>Opción elegida</th><th>Resultado</th><th>Intento</th><th>Fecha y hora</th></tr></thead>
            <tbody>{dashboard.attempts.map(attempt => <tr key={attempt.id}>
              <td><strong>{attempt.topicTitle}</strong><span className="table-detail">{attempt.activityType === 'MAIN_ACTIVITY' ? 'Actividad principal · A' : attempt.activityType === 'REINFORCEMENT' ? 'Refuerzo · R' : 'Teoría consultada · T'}{attempt.topicId}</span></td>
              <td>{attempt.selectedOption ? <RichText text={attempt.selectedOption} /> : '—'}</td>
              <td><span className={`result-badge ${attempt.isCorrect === null ? 'consulted' : attempt.isCorrect ? 'correct' : 'wrong'}`}>{attempt.isCorrect === null ? 'Consultada' : attempt.isCorrect ? '✓ Correcto' : '× Incorrecto'}</span></td>
              <td>{attempt.attemptNumber}</td>
              <td><time dateTime={attempt.timestamp}>{new Date(attempt.timestamp).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'medium' })}</time>{attempt.completedAt && attempt.isCorrect === 1 && <span className="table-detail">Completitud registrada</span>}</td>
            </tr>)}</tbody>
          </table>
        </div>}
      </section>
    </>}
  </section>;
}
