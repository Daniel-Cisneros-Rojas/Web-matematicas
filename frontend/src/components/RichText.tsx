import { InlineMath } from 'react-katex';

// Renders plain text and inline math segments returned by the API.
export function RichText({ text }: { text: string }) {
  const mathSegments = text.split(/\$(.+?)\$/g);
  return <>{mathSegments.map((part, index) => index % 2 ? <InlineMath key={index} math={part} /> : <span key={index}>{part}</span>)}</>;
}
