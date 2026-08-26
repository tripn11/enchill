import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface RouterInstance {
  push: (href: string) => void;
  replace: (href: string) => void;
  back: () => void;
  forward: () => void;
  refresh: () => void;
  prefetch: (href: string) => void;
}

interface NavigationContextType {
  pathname: string;
  searchParams: URLSearchParams;
  params: Record<string, string>;
  router: RouterInstance;
  navigate: (href: string, replace?: boolean) => void;
}

const NavigationContext = createContext<NavigationContextType | null>(null);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname || '/';
  });

  const [searchParams, setSearchParams] = useState<URLSearchParams>(() => {
    if (typeof window === 'undefined') return new URLSearchParams();
    return new URLSearchParams(window.location.search);
  });

  const [params, setParams] = useState<Record<string, string>>({});

  const updateRoute = useCallback((newUrl?: string) => {
    if (typeof window === 'undefined') return;
    const path = window.location.pathname || '/';
    setCurrentPath(path);
    setSearchParams(new URLSearchParams(window.location.search));

    // Calculate dynamic segment params e.g. /products/[id]
    const segments = path.replace(/^\/+|\/+$/g, '').split('/');
    if (segments[0] === 'products' && segments[1]) {
      setParams({ id: segments[1] });
    } else if (segments[0] === 'gallery' && segments[1]) {
      setParams({ id: segments[1] });
    } else {
      setParams({});
    }
  }, []);

  useEffect(() => {
    updateRoute();
    const handlePopState = () => {
      updateRoute();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [updateRoute]);

  const navigate = useCallback((href: string, replace = false) => {
    if (typeof window === 'undefined') return;
    if (replace) {
      window.history.replaceState({}, '', href);
    } else {
      window.history.pushState({}, '', href);
    }
    updateRoute(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [updateRoute]);

  const router: RouterInstance = {
    push: (href: string) => navigate(href, false),
    replace: (href: string) => navigate(href, true),
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    refresh: () => updateRoute(),
    prefetch: () => {}
  };

  return (
    <NavigationContext.Provider
      value={{
        pathname: currentPath,
        searchParams,
        params,
        router,
        navigate
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export function useRouter(): RouterInstance {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useRouter must be used within a NavigationProvider');
  }
  return context.router;
}

export function usePathname(): string {
  const context = useContext(NavigationContext);
  if (!context) {
    return typeof window !== 'undefined' ? window.location.pathname || '/' : '/';
  }
  return context.pathname;
}

export function useSearchParams(): URLSearchParams {
  const context = useContext(NavigationContext);
  if (!context) {
    return typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  }
  return context.searchParams;
}

export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  const context = useContext(NavigationContext);
  if (!context) {
    return {} as T;
  }
  return context.params as T;
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  replace?: boolean;
  scroll?: boolean;
  children: React.ReactNode;
}

export const Link: React.FC<LinkProps> = ({
  href,
  replace = false,
  scroll = true,
  children,
  className,
  onClick,
  ...props
}) => {
  const { navigate } = useContext(NavigationContext) || {
    navigate: (url: string) => {
      window.location.href = url;
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (!e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && (!props.target || props.target === '_self')) {
      e.preventDefault();
      navigate(href, replace);
      if (scroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <a href={href} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};
