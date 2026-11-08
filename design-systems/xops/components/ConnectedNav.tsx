"use client";

import React, { createContext, useContext } from "react";

const ConnectedNavContext = createContext(false);

/** Wrap a standalone prototype route in this so its Sidebar becomes the master nav
 *  (all groups expanded, headers link to their first screen). Embeds don't wrap it,
 *  so they keep the original active-group-only Sidebar. */
export function ConnectedNavProvider({ children }: { children: React.ReactNode }) {
  return <ConnectedNavContext.Provider value={true}>{children}</ConnectedNavContext.Provider>;
}

export function useConnectedNav() {
  return useContext(ConnectedNavContext);
}
