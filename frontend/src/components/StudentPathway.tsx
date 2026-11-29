import type { Pathway } from '../types/learning';

// Shows the learner's overall completion percentage above the pathway cards.
export function LearningProgress({ data }: { data: Pathway }) {
  const completed = data.topics.filter(topic => topic.status === 'COMPLETED').length;
  const percent = data.topics.length ? completed / data.topics.length * 100 : 0;

  return <section className="hero">
      <div className="eyebrow"><span className="spark">✳</span> TU RUTA, A TU RITMO</div>
      <h1>Aprender matemáticas<br /><em>puede sentirse distinto.</em></h1>
      <p>Un paso a la vez. Si algo cuesta, aquí tienes una nueva forma de verlo.</p>
      <div className="progress-caption"><span>Tu recorrido</span><span>{completed} de {data.topics.length} temas</span></div>
      <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
    </section>
}

// Lists topic completion states and highlights the current topic.
export function StudentPathway({ data }: { data: Pathway }) {
  return <aside className="path-card">
      <div className="card-heading">
        <div><span className="section-kicker">EL RECORRIDO</span><h2>Tu ruta de aprendizaje</h2></div>
        <span className="topic-count">{String(data.topics.length).padStart(2, '0')} temas</span>
      </div>
      <div className="topic-list">{data.topics.map((topic, index) => <div className={`topic ${topic.status.toLowerCase()}`} key={topic.id}>
        <div className="topic-marker">{topic.status === 'COMPLETED' ? '✓' : topic.status === 'LOCKED' ? '·' : `0${index + 1}`}</div>
        <div className="topic-copy"><strong>{topic.title}</strong><span>{topic.status === 'COMPLETED' ? 'Tema completado' : topic.status === 'LOCKED' ? 'Se desbloquea al avanzar' : 'Estás aquí'}</span></div>
        <span className="topic-status">{topic.status === 'COMPLETED' ? 'LISTO' : topic.status === 'IN_PROGRESS' ? 'AHORA' : 'PRONTO'}</span>
      </div>)}</div>
      <div className="aside-note"><span>✳</span><p>Cada paso cuenta. <strong>Avanza a tu manera.</strong></p></div>
  </aside>;
}
