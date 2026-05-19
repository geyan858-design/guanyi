export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: '时令', path: '/', icon: 'Sun' },
  { label: '探索', path: '/discovery', icon: 'Compass' },
  { label: '实践', path: '/practice', icon: 'Activity' },
  { label: '消息', path: '/messages', icon: 'MessageSquare' },
  { label: '我的', path: '/profile', icon: 'UserCircle' },
];

export const CATEGORIES = [
  { id: 'meridian', label: '3D 经络', icon: 'Accessibility', color: 'bg-primary/10', iconColor: 'text-primary' },
  { id: 'encyclopedia', label: '本草百科', icon: 'Leaf', color: 'bg-secondary/10', iconColor: 'text-secondary' },
  { id: 'formula', label: '经典方剂', icon: 'Book', color: 'bg-tertiary/10', iconColor: 'text-tertiary' },
  { id: 'lecture', label: '名医讲堂', icon: 'PlayCircle', color: 'bg-primary-container/20', iconColor: 'text-on-primary-container' },
];
