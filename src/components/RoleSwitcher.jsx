import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Check, Laptop, Link2, Sparkles } from 'lucide-react';
import { useRole } from '../context/RoleContext';

const MODES = [
  { id: 'all', label: 'All of me', icon: Sparkles, accent: 'sun', hash: '' },
  { id: 'sde', label: 'SDE mode', icon: Laptop, accent: 'teal', hash: '#sde' },
  { id: 'aiml', label: 'AI/ML mode', icon: Bot, accent: 'violet', hash: '#aiml' },
];

export function RoleSwitcher() {
  const { role, setRole } = useRole();
  const [copiedLink, setCopiedLink] = useState(false);

  const activeHash = role === 'all' ? '' : `#${role}`;

  const handleCopyShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}${activeHash}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5">
      <div
        role="radiogroup"
        aria-label="Switch portfolio focus between All, SDE mode, and AI/ML mode"
        className="sticker-sm inline-flex flex-wrap items-center gap-1 rounded-full bg-white p-1"
      >
        {MODES.map((item) => {
          const Icon = item.icon;
          const active = role === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setRole(item.id)}
              className={`relative inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors sm:text-sm ${
                active ? 'text-[#231942]' : 'text-[#433a63] hover:text-[#231942]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="role-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  className={`absolute inset-0 rounded-full border-2 border-[#231942] accent-${item.accent}`}
                />
              )}
              <Icon
                className={`relative z-10 h-3.5 w-3.5 ${
                  active && item.accent === 'violet' ? 'text-white' : ''
                }`}
              />
              <span
                className={`relative z-10 ${
                  active && item.accent === 'violet' ? 'text-white' : ''
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Shareable #sde / #aiml shortcut copy */}
      {role !== 'all' && (
        <button
          type="button"
          onClick={handleCopyShare}
          title={`Copy shareable ${activeHash} link`}
          className="sticker-sm inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-[#231942] hover:bg-[var(--primary-soft)]"
        >
          {copiedLink ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#2EC4B6]" />
              Copied {activeHash}
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5" />
              Share {activeHash}
            </>
          )}
        </button>
      )}
    </div>
  );
}

