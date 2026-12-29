'use client';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Camera,
  Clapperboard,
  FolderOpen,
  Image as ImageIcon,
  PanelLeftClose,
  PanelLeftOpen,
  Workflow,
} from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { IconButton } from '@/components/mosh/icon-button';
import { NavGroup, NavItem, NavList } from '@/components/mosh/nav-list';
type NavEntry = {
  id: string;
  label: string;
  icon: ReactNode;
  count?: number;
  badge?: string;
};
const SECTIONS: {
  title: string;
  items: NavEntry[];
}[] = [
  {
    title: 'Studio',
    items: [
      { id: 'studio', label: 'Studio', icon: <Camera /> },
      { id: 'assets', label: 'Assets', icon: <FolderOpen />, count: 128 },
      { id: 'workflows', label: 'Workflows', icon: <Workflow /> },
    ],
  },
  {
    title: 'Create',
    items: [
      { id: 'image', label: 'Image', icon: <ImageIcon /> },
      { id: 'video', label: 'Video', icon: <Clapperboard />, badge: 'new' },
    ],
  },
];
export function NavListSidebar() {
  const [active, setActive] = useState('studio');
  return (
    <div className="w-[244px] rounded-mosh-xl bg-mosh-raised p-3 ring-1 ring-inset ring-mosh-raised-line">
      <NavList aria-label="Studio">
        {SECTIONS.map((section) => (
          <NavGroup key={section.title} title={section.title}>
            {section.items.map((item) => (
              <NavItem
                key={item.id}
                icon={item.icon}
                active={active === item.id}
                count={item.count}
                badge={
                  item.badge ? (
                    <Badge variant="solid" size="sm">
                      {item.badge}
                    </Badge>
                  ) : undefined
                }
                onClick={() => setActive(item.id)}
              >
                {item.label}
              </NavItem>
            ))}
          </NavGroup>
        ))}
      </NavList>
    </div>
  );
}
export function NavListCollapsed() {
  const [collapsed, setCollapsed] = useState(true);
  const [active, setActive] = useState('assets');
  return (
    <div
      className={
        collapsed
          ? 'w-[76px] rounded-mosh-xl bg-mosh-raised p-2 ring-1 ring-inset ring-mosh-raised-line'
          : 'w-[244px] rounded-mosh-xl bg-mosh-raised p-3 ring-1 ring-inset ring-mosh-raised-line'
      }
    >
      <div className={collapsed ? 'mb-3 flex justify-center' : 'mb-3 flex justify-end'}>
        <IconButton
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed((value) => !value)}
          className="aria-expanded:bg-transparent aria-expanded:text-mosh-muted"
        >
          {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
        </IconButton>
      </div>
      <NavList collapsed={collapsed} aria-label="Studio">
        {SECTIONS.map((section) => (
          <NavGroup key={section.title} title={section.title}>
            {section.items.map((item) => (
              <NavItem
                key={item.id}
                icon={item.icon}
                active={active === item.id}
                count={item.count}
                badge={
                  item.badge ? (
                    <Badge variant="solid" size="sm">
                      {item.badge}
                    </Badge>
                  ) : undefined
                }
                onClick={() => setActive(item.id)}
              >
                {item.label}
              </NavItem>
            ))}
          </NavGroup>
        ))}
      </NavList>
    </div>
  );
}
const DOCS_LINKS = [
  { href: '/mosh/components/tabs', label: 'Tabs' },
  { href: '/mosh/components/breadcrumbs', label: 'Breadcrumbs' },
  { href: '/mosh/components/nav-list', label: 'Nav list' },
  { href: '/mosh/components/tab-bar', label: 'Tab bar' },
];
export function NavListLinks() {
  const pathname = usePathname();
  return (
    <div className="w-[244px]">
      <NavList aria-label="Navigation components">
        <NavGroup title="Navigation">
          {DOCS_LINKS.map((link) => (
            <NavItem key={link.href} asChild active={pathname === link.href}>
              <Link href={link.href}>{link.label}</Link>
            </NavItem>
          ))}
        </NavGroup>
      </NavList>
    </div>
  );
}
