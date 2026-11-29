import type { Pathway } from '../types/learning';
import { ActivityView } from './ActivityView';
import { TheoryView } from './TheoryView';

// Selects the activity, theory, or completion content for the backend's current step.
export function ActivityPanel({ data, selected, feedback, error, loading, onSelect, onAnswer, onConsultTheory, onRetry }: {
  data: Pathway;
  selected: string;
  feedback: string;
  error: string;
  loading: boolean;
  onSelect: (optionId: string) => void;
  onAnswer: () => void;
  onConsultTheory: () => void;
  onRetry: () => void;
}) {
  return <section className="activity-card" aria-live="polite">
    {error && <div className="error-banner" role="alert">{error}<button onClick={onRetry}>Reintentar</button></div>}
    {feedback && <p className={`feedback ${feedback.startsWith('¡') ? 'good' : 'incorrect'}`} role="status">{feedback}</p>}
    {data.progress.completed
      ? <div className="complete-state"><span className="activity-icon">✦</span><span className="section-kicker">RECORRIDO COMPLETADO</span><h2>¡Lo lograste!</h2><p>Has completado todos los temas de tu ruta. Cada problema que resolviste te trajo hasta aquí.</p></div>
      : data.progress.currentStep === 'THEORY'
        ? <TheoryView data={data} loading={loading} onContinue={onConsultTheory} />
        : <ActivityView data={data} selected={selected} loading={loading} onSelect={onSelect} onSubmit={onAnswer} />}
  </section>;
}
