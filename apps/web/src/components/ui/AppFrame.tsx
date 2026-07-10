import { PropsWithChildren } from "react";

export function AppFrame({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <div className="page-glow page-glow-left" />
      <div className="page-glow page-glow-right" />
      {children}
    </div>
  );
}
