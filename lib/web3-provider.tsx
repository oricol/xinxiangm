'use client';

import { getDefaultConfig, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import { mainnet, arbitrum, optimism, polygon, bsc, base } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, useMemo } from 'react';
import '@rainbow-me/rainbowkit/styles.css';

export function Web3Provider({ children }: { children: React.ReactNode }) {
  // 使用 useMemo 确保只初始化一次
  const config = useMemo(() => getDefaultConfig({
    appName: 'Web3 Token Platform',
    projectId: 'YOUR_PROJECT_ID', // 需要在 WalletConnect Cloud 获取
    chains: [mainnet, bsc, polygon, base, arbitrum, optimism],
    ssr: true,
  }), []);

  const [queryClient] = useState(() => new QueryClient());

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>{children}</RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
