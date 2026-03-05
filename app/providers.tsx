"use client";

import "@rainbow-me/rainbowkit/styles.css";
import * as React from "react";
import { WagmiProvider, http } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RainbowKitProvider, lightTheme, getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet, arbitrum, optimism, polygon, base, sepolia } from "wagmi/chains";

const config = getDefaultConfig({
  appName: "Mushee",
  // Replace this with your real WalletConnect Project ID for production.
  projectId: "MUSHEE_DEMO_PROJECT_ID",
  chains: [base, arbitrum, optimism, polygon, mainnet, sepolia],
  transports: {
    [base.id]: http(),
    [arbitrum.id]: http(),
    [optimism.id]: http(),
    [polygon.id]: http(),
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
  ssr: true,
});

const qc = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  const rkTheme = lightTheme({
    accentColor: "#E11D48",
    accentColorForeground: "#ffffff",
    borderRadius: "large",
    fontStack: "system",
    overlayBlur: "small",
  });

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={qc}>
        <RainbowKitProvider theme={rkTheme}>{children}</RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
