import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

/* Hash-based router: deep-linkable, refresh-safe on static hosting. */

export interface RouteLocation {
  path: string;
  query: URLSearchParams;
}

interface RouterValue extends RouteLocation {
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue | null>(null);

export function parseHash(): RouteLocation {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart] = raw.split("?");
  const path = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
  return { path: path === "" ? "/" : path, query: new URLSearchParams(queryPart ?? "") };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState<RouteLocation>(() => parseHash());

  useEffect(() => {
    const onChange = () => setLoc(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = `#${to.startsWith("/") ? to : `/${to}`}`;
    if (window.location.hash === target) return;
    window.location.hash = target;
  }, []);

  return (
    <RouterContext.Provider value={{ ...loc, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used inside <RouterProvider>");
  return ctx;
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a href={`#${to}`} {...rest}>
      {children}
    </a>
  );
}
