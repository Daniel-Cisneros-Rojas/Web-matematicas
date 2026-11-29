import type { Pathway } from '../types/learning';
import { RichText } from './RichText';

// Displays the current topic's explanation and requests the server-side theory transition.
export function TheoryView({ data, loading, onContinue }: {
  data: Pathway;
  loading: boolean;
  onContinue: () => void;
}) {
  return <>
    <div className="activity-top">
      <div className="activity-icon theory-icon">T</div>
      <span className="section-kicker">UN MOMENTO PARA ENTENDER</span>
      <span className="step-count">TEORÍA · T{data.progress.currentTopicId}</span>
    </div>
    <h2>Volvamos a la idea, sin prisa.</h2>
    <p className="subcopy">Una explicación puede hacer que todo encaje.</p>
    <div className="theory-box"><span className="theory-label">LA IDEA CLAVE</span><p><RichText text={data.theory ?? ''} /></p></div>
    <div className="hint"><span>✳</span> Cuando estés listo, prueba una actividad más.</div>
    <button className="primary-btn" disabled={loading} onClick={onContinue}>Entendido, continuar <span>→</span></button>
  </>;
}
