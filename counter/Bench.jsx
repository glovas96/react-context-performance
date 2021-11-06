import { useState } from 'react';
import Monolith from './Monolith.jsx';
import Split from './Split.jsx';

export default function Bench() {
  const [mode, setMode] = useState('mono');

  return (
    <div>
      <h1>Context splitting</h1>
      <nav>
        <button
          type="button"
          className={mode === 'mono' ? 'is-active' : ''}
          onClick={() => setMode('mono')}
        >
          один контекст
        </button>
        <button
          type="button"
          className={mode === 'split' ? 'is-active' : ''}
          onClick={() => setMode('split')}
        >
          два контекста
        </button>
      </nav>
      {mode === 'mono' ? <Monolith /> : <Split />}
      <p className="tag">
        Меняй theme — в mono перерисуется и UserReader. В split — только ThemeReader.
      </p>
    </div>
  );
}