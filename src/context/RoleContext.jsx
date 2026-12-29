import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const VALID_ROLES = new Set(['all', 'sde', 'aiml']);

function getRoleFromHash() {
  if (typeof window === 'undefined') return 'all';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'sde') return 'sde';
  if (hash === 'aiml') return 'aiml';
  return 'all';
}

const RoleContext = createContext({
  role: 'all',
  setRole: () => {},
});

export function RoleProvider({ children }) {
  const [role, setRoleState] = useState(getRoleFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const next = getRoleFromHash();
      if (next !== 'all' || window.location.hash === '' || window.location.hash === '#all') {
        setRoleState(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const setRole = useCallback((nextRole) => {
    const safeRole = VALID_ROLES.has(nextRole) ? nextRole : 'all';
    setRoleState(safeRole);
    try {
      const newHash = safeRole === 'all' ? '' : `#${safeRole}`;
      const newUrl = `${window.location.pathname}${window.location.search}${newHash}`;
      window.history.replaceState(null, '', newUrl);
    } catch {
      // Ignore history errors in restricted environments.
    }
  }, []);

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  return useContext(RoleContext);
}

