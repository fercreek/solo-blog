import { useEffect, useState } from 'react';
import '../styles/proposals.css';

// Switches between the three layout proposals. Open one directly with ?v=a, ?v=b or ?v=c.
const OPTIONS = [['a', 'A Editorial'], ['b', 'B Mosaico'], ['c', 'C Dos mitades']];
const initial = () => {
  const value = new URLSearchParams(location.search).get('v') || sessionStorage.getItem('layout');
  return OPTIONS.some(([id]) => id === value) ? value : 'a';
};

export default function ProposalPicker() {
  const [layout, setLayout] = useState('a');
  useEffect(() => setLayout(initial()), []);
  useEffect(() => {
    document.documentElement.dataset.layout = layout;
  }, [layout]);
  const pick = (id) => { sessionStorage.setItem('layout', id); setLayout(id); };
  return (
    <div className="pick" role="group" aria-label="Propuestas">
      {OPTIONS.map(([id, name]) => <button key={id} type="button" aria-pressed={id === layout} onClick={() => pick(id)}>{name}</button>)}
    </div>
  );
}
