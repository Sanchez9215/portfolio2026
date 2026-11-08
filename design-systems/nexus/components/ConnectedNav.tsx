"use client";

import React, { createContext, useContext } from "react";

const ConnectedNavContext = createContext(false);
const SidebarLogoContext = createContext<React.ReactNode>(null);

/** Wrap a standalone prototype route in this so its Sidebar becomes the master nav
 *  (all groups expanded, headers link to their first screen). Embeds don't wrap it,
 *  so they keep the original active-group-only Sidebar. */
export function ConnectedNavProvider({ children, logo = null }: { children: React.ReactNode; logo?: React.ReactNode }) {
  return (
    <ConnectedNavContext.Provider value={true}>
      <SidebarLogoContext.Provider value={logo}>{children}</SidebarLogoContext.Provider>
    </ConnectedNavContext.Provider>
  );
}

/** The prototype's own brand mark for the Sidebar's logo slot (null in the design system itself). */
export function useSidebarLogo() {
  return useContext(SidebarLogoContext);
}

export function useConnectedNav() {
  return useContext(ConnectedNavContext);
}
