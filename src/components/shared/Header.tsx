import { useEffect, useState } from 'react';
import { INSTAGRAM_URL } from '../../config/constants';
import { navItems } from '../../data/header';
import { NavLink } from '../header/NavLink';
import { NavLogo } from '../header/NavLogo';
import { Lada } from '../svg/Lada';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    const updatePath = () => {
      setCurrentPath(window.location.pathname);
    };

    updatePath();

    document.addEventListener('astro:page-load', updatePath);
    window.addEventListener('popstate', updatePath);

    return () => {
      document.removeEventListener('astro:page-load', updatePath);
      window.removeEventListener('popstate', updatePath);
    };
  }, []);

  const isLinkActive = (linkTo: string) => {
    if (!currentPath || linkTo === '/' || linkTo === '') return false;
    const normalize = (path: string) => path.replace(/\/+$/, '') || '/';
    const normalizedCurrent = normalize(currentPath);
    const normalizedTarget = normalize(linkTo);
    return normalizedCurrent === normalizedTarget;
  };

  return (
    <header className="w-full bg-transparent mx-auto sticky top-0 left-0 z-10">
      <nav className="relative z-20 bg-darkPurple text-yellow">
        <div className="w-full max-w-screen-xl flex flex-col lg:flex-row lg:items-center lg:justify-between lg:py-4 px-4 sm:px-6 lg:px-8 mx-auto relative">
          <div className="hidden lg:flex items-center">
            <NavLogo />
          </div>

          <div className="z-30 w-full flex justify-between items-center py-4 lg:hidden">
            <NavLogo />

            <button
              type="button"
              className="flex size-11 items-center justify-center focus:outline-none"
              aria-label={isOpen ? 'Zavřít navigaci' : 'Otevřít navigaci'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((open) => !open)}
              data-track-event="click"
              data-track-category="Header"
              data-track-label="Header/MobileMenuToggle"
            >
              <span className="relative block h-6 w-7" aria-hidden="true">
                <span className={`absolute left-0 top-1 h-0.5 w-7 bg-yellow transition-transform ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
                <span className={`absolute left-0 top-3 h-0.5 w-7 bg-yellow transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
                <span className={`absolute left-0 top-5 h-0.5 w-7 bg-yellow transition-transform ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
              </span>
            </button>
          </div>

          {isOpen && (
            <ul className="flex flex-col items-center justify-start gap-y-6 pt-12 sm:pt-16 lg:hidden absolute top-full left-0 w-full h-[100svh] bg-darkPurple z-20">
              {navItems.map((navItem) => (
                <li key={navItem.text}>
                  <NavLink
                    {...navItem}
                    isActive={isLinkActive(navItem.linkTo)}
                    onClick={() => setIsOpen(false)}
                    data-track-event="click"
                    data-track-category="Header"
                    data-track-label={`Header/Mobile/${navItem.text}`}
                  />
                </li>
              ))}
              <li className="mt-4 [&>svg]:w-8 [&>svg]:h-8">
                <Lada fillColor="fill-yellow group-hover:fill-lightGreen duration-200" />
              </li>
            </ul>
          )}

          {/* Centered Desktop NavItems */}
          <ul className="hidden lg:flex items-center space-x-20 xl:space-x-28 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            {navItems.map((navItem) => (
              <li key={navItem.text}>
                <NavLink
                  {...navItem}
                  isActive={isLinkActive(navItem.linkTo)}
                  data-track-event="click"
                  data-track-category="Header"
                  data-track-label={`Header/Desktop/${navItem.text}`}
                />
              </li>
            ))}
          </ul>

          {/* Right-aligned Desktop Instagram */}
          <div className="hidden lg:flex items-center [&>svg]:w-auto [&>svg]:h-8">
            <Lada fillColor="fill-yellow group-hover:fill-lightGreen duration-200" />
          </div>

        </div>
      </nav>
    </header>
  );
};