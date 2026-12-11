import React, { useState, useEffect } from 'react';

export interface MenuLink {
  label: string;
  href: string;
}

export interface MenuGroup {
  title: string;
  links: MenuLink[];
}

interface MenuProps {
  groups?: MenuGroup[];
  links?: MenuLink[];
  socials?: MenuLink[];
  base?: string;
}

const DEFAULT_LINKS: MenuLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'El Escuadrón', href: '#escuadron' },
  { label: 'Operaciones', href: '#operaciones' },
  { label: 'Únete', href: '#unete' },
];

const DEFAULT_GROUPS: MenuGroup[] = [
  { title: 'Navegación', links: DEFAULT_LINKS },
];

const DEFAULT_SOCIALS: MenuLink[] = [
  { label: 'DISCORD', href: '#' },
  { label: 'YOUTUBE', href: '#' },
  { label: 'INSTAGRAM', href: '#' },
];

const Menu: React.FC<MenuProps> = ({
  groups,
  links,
  socials = DEFAULT_SOCIALS,
  base,
}) => {
  const resolvedBase =
    base ||
    (typeof import.meta !== 'undefined' && (import.meta as any).env?.BASE_URL) ||
    '/';
  const normalizedBase = resolvedBase.endsWith('/')
    ? resolvedBase
    : resolvedBase + '/';

  const resolvedGroups: MenuGroup[] =
    groups && groups.length > 0
      ? groups
      : links && links.length > 0
      ? [{ title: 'Menú', links }]
      : DEFAULT_GROUPS;

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);
  const toggle = () => setOpen((prev) => !prev);

  return (
    <>
      <header className="swd-header" role="banner">
        <a
          href={normalizedBase}
          className="swd-header__logo-placeholder"
          aria-label="Página principal"
        >
          SWD-085
        </a>
        <button
          type="button"
          className={`swd-menu-btn${open ? ' swd-menu-btn--active' : ''}`}
          onClick={toggle}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          <span>Menú</span>
          <span className="swd-menu-btn__icon" aria-hidden="true">
            <span className="swd-menu-btn__line" />
            <span className="swd-menu-btn__line" />
            <span className="swd-menu-btn__line" />
          </span>
        </button>
      </header>

      <nav
        className={`swd-overlay${open ? ' swd-overlay--active' : ''}`}
        id="swd-overlay"
        aria-label="Menú principal"
        role="navigation"
      >
        <div className="swd-overlay__content">
          <div className="swd-overlay__groups">
            {resolvedGroups.map((group, gi) => (
              <div className="swd-overlay__group" key={gi}>
                <h3 className="swd-overlay__group-title">{group.title}</h3>
                <ul className="swd-overlay__group-links">
                  {group.links.map((link, li) => (
                    <li key={li}>
                      <a
                        href={link.href}
                        className="swd-overlay__link"
                        onClick={close}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="swd-overlay__socials">
            {socials.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="swd-overlay__social-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Menu;