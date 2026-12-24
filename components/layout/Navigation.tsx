'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import { ESSAY_CATEGORIES } from '@/types/article';
import styles from './Navigation.module.css';
import { SearchBar } from '@/components/search/SearchBar';

import { LanguageSwitch } from './LanguageSwitch';

interface NavItem {
  href: string;
  label: string;
  key: string;
}

const navItems: NavItem[] = [
  { href: '/', label: '首页', key: 'home' },
  { href: '/ai', label: 'AI', key: 'ai' },
  { href: '/products', label: '产品', key: 'products' },
  { href: '/essays', label: '随感', key: 'essays' },
  { href: '/projects', label: '作品', key: 'projects' },
];

export function Navigation() {
  const [english, setEnglish] = useState(false);
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    if (href === '/essays') {
      return ESSAY_CATEGORIES.some((category) => pathname.split('/')[1] === category);
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className={`nav-header ${styles.root}`}>
        <div className="container">
          <nav className="nav-content">
            <Link href="/" className="nav-brand">
              <img src="/images/personal-photo.jpg" alt="宇文平野头像" className="brand-avatar" />
              <span className={styles.brandIdentity}>
                <span className="brand-text">宇文平野</span>
                <span className={styles.brandTagline}>用作品书写人生</span>
              </span>
            </Link>

            <div className="nav-menu">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="nav-actions">
              <SearchBar english={english} placeholder="搜索..." />
            </div>
            <LanguageSwitch english={english} onChange={setEnglish} />
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(open => !open)}
              aria-label="切换导航菜单"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <Menu size={24} />
            </button>
          </nav>
        </div>
      </header>

      <div id="mobile-navigation" inert={!mobileMenuOpen} className={`${styles.root} mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-content">
          <SearchBar english={english} placeholder="搜索文章..." onNavigate={() => setMobileMenuOpen(false)} />
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`mobile-link ${isActive(item.href) ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
