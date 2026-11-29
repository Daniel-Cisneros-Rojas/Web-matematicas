import type { Pathway } from '../types/learning';
import { RichText } from './RichText';

// Renders the active multiple-choice activity and returns only the selected option ID.
export function ActivityView({ data, selected, loading, onSelect, onSubmit }: {
  data: Pathway;
  selected: string;
  loading: boolean;
  onSelect: (optionId: string) => void;
  onSubmit: () => void;
}) {
  const reinforcement = data.progress.currentStep === 'REINFORCEMENT';
  return <>
    <div className="activity-top">
      <div className="activity-icon">{reinforcement ? 'R' : 'A'}</div>
      <span className="section-kicker">{reinforcement ? 'UN POCO MÁS DE PRÁCTICA' : 'TU SIGUIENTE PASO'}</span>
      <span className="step-count">{reinforcement ? 'REFUERZO · R' : 'ACTIVIDAD · A'}{data.progress.currentTopicId}</span>
    </div>
    <h2>{reinforcement ? 'Inténtalo con este ejercicio.' : 'Empecemos con algo concreto.'}</h2>
    <p className="question"><RichText text={data.activity?.prompt ?? ''} /></p>
    <p className="select-label">ELIGE UNA RESPUESTA</p>
    <div className="options">{data.activity?.options.map((option, index) => <button
      key={option.id}
      className={`option ${selected === option.id ? 'selected' : ''}`}
      onClick={() => onSelect(option.id)}
    >
      <span className="option-letter">{String.fromCharCode(65 + index)}</span>
      <span className="option-text"><RichText text={option.text} /></span>
      <span className="radio">{selected === option.id && <span />}</span>
    </button>)}</div>
    <button className="primary-btn" disabled={!selected || loading} onClick={onSubmit}>
      {loading ? 'Guardando…' : 'Comprobar respuesta'} <span>→</span>
    </button>
    <p className="privacy-note"><span>⌁</span> Tu progreso se guarda automáticamente.</p>
  </>;
}
