import { createContext, useContext, useState } from 'react';
import { useRenderCount } from './useRenderCount.js';

const Ctx = createContext(null);

function ThemeReader() {
  const ctx = useContext(Ctx);
  const renders = useRenderCount();
  return (
    <div className="card">
      <span className="tag">ThemeReader renders: {renders}</span>
      <p>theme: {ctx.theme}</p>
    </div>
  );
}

function UserReader() {
  const ctx = useContext(Ctx);
  const renders = useRenderCount();
  return (
    <div className="card">
      <span className="tag">UserReader renders: {renders}</span>
      <p>user: {ctx.user}</p>
    </div>
  );
}

export default function Monolith() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState('ada');
  const value = { theme, setTheme, user, setUser };

  return (
  <Ctx.Provider value={value}>
    <div className="row">
      <ThemeReader />
      <UserReader />
    </div>
    <p>
      <button type="button" onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
        toggle theme
      </button>{' '}
      <button type="button" onClick={() => setUser((u) => (u === 'ada' ? 'linus' : 'ada'))}>
        toggle user
      </button>
    </p>
  </Ctx.Provider>
  );
}