import { usePathname } from './usePathname';

export function useActiveLink(path: string, deep = true): boolean {
  const pathname = usePathname();

  const normalizedPath = path.endsWith('/') ? path : `${path}/`;
  const normalizedPathname = pathname.endsWith('/') ? pathname : `${pathname}/`;

  if (deep) {
    return normalizedPathname.includes(normalizedPath);
  }

  return normalizedPathname === normalizedPath;
}
