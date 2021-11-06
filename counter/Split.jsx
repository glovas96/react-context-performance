import { createContext, useContext, useMemo, useState } from 'react';
import { useRenderCount } from './useRenderCount.js';

const ThemeCtx = createContext(null);
const UserCtx = createContext(null);

function ThemeReader() {
  const theme = useContext(ThemeCtx);
  const renders = useRenderCount();
  return (
    <div className="card">
      <span className="tag">ThemeReader renders: {renders}</span>
      <p>theme: {theme}</p>
    </div>
  );
}

function UserReader() {
  const user = useContext(UserCtx);
  const renders = useRenderCount();
  return (
    <div className="card">
      <span className="tag">UserReader renders: {renders}</span>
      <p>user: {user}</p>
    </div>
  );
}

export default function Split() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState('ada');

  const themeValue = useMemo(() => theme, [theme]);
  const userValue = useMemo(() => user, [user]);

  return (
    <ThemeCtx.Provider value={themeValue}>
      <UserCtx.Provider value={userValue}>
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
      </UserCtx.Provider>
    </ThemeCtx.Provider>
  );
}