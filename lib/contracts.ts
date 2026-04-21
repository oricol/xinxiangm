// 支持的链配置
import { base, baseSepolia, bsc, bscTestnet, mainnet, sepolia, polygon, polygonMumbai, arbitrum, arbitrumSepolia } from 'wagmi/chains'

// OEC 自定义配置
const oec = {
  id: 66,
  name: 'OKExChain',
  network: 'oec',
  nativeCurrency: {
    name: 'OKExChain',
    symbol: 'OKT',
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ['https://exchainrpc.okex.org'] },
    public: { http: ['https://exchainrpc.okex.org'] },
  },
  blockExplorers: {
    default: { name: 'OKLink', url: 'https://www.oklink.com/okexchain' },
  },
}

const oecTestnet = {
  id: 65,
  name: 'OKExChain Testnet',
  network: 'oectest',
  nativeCurrency: {
    name: 'OKExChain Testnet',
    symbol: 'OKT',
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ['https://exchaintestrpc.okex.org'] },
    public: { http: ['https://exchaintestrpc.okex.org'] },
  },
  blockExplorers: {
    default: { name: 'OKLink Testnet', url: 'https://www.oklink.com/okexchain-test' },
  },
}

export interface ChainConfig {
  id: number
  name: string
  rpcUrl: string
  explorerUrl: string
  nativeCurrency: {
    name: string
    symbol: string
    decimals: number
  }
}

export const CHAIN_CONFIGS: Record<number, ChainConfig> = {
  [base.id]: {
    id: base.id,
    name: 'Base',
    rpcUrl: 'https://mainnet.base.org',
    explorerUrl: 'https://basescan.org',
    nativeCurrency: base.nativeCurrency,
  },
  [baseSepolia.id]: {
    id: baseSepolia.id,
    name: 'Base Sepolia',
    rpcUrl: 'https://sepolia.base.org',
    explorerUrl: 'https://sepolia.basescan.org',
    nativeCurrency: baseSepolia.nativeCurrency,
  },
  [bsc.id]: {
    id: bsc.id,
    name: 'BSC',
    rpcUrl: 'https://bsc-dataseed.binance.org/',
    explorerUrl: 'https://bscscan.com',
    nativeCurrency: bsc.nativeCurrency,
  },
  [bscTestnet.id]: {
    id: bscTestnet.id,
    name: 'BSC Testnet',
    rpcUrl: 'https://data-seed-prebsc-1-s1.binance.org:8545/',
    explorerUrl: 'https://testnet.bscscan.com',
    nativeCurrency: bscTestnet.nativeCurrency,
  },
  [mainnet.id]: {
    id: mainnet.id,
    name: 'Ethereum',
    rpcUrl: 'https://eth.llamarpc.com',
    explorerUrl: 'https://etherscan.io',
    nativeCurrency: mainnet.nativeCurrency,
  },
  [sepolia.id]: {
    id: sepolia.id,
    name: 'Sepolia',
    rpcUrl: 'https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161',
    explorerUrl: 'https://sepolia.etherscan.io',
    nativeCurrency: sepolia.nativeCurrency,
  },
  [polygon.id]: {
    id: polygon.id,
    name: 'Polygon',
    rpcUrl: 'https://polygon-rpc.com',
    explorerUrl: 'https://polygonscan.com',
    nativeCurrency: polygon.nativeCurrency,
  },
  [polygonMumbai.id]: {
    id: polygonMumbai.id,
    name: 'Polygon Mumbai',
    rpcUrl: 'https://rpc-mumbai.maticvigil.com',
    explorerUrl: 'https://mumbai.polygonscan.com',
    nativeCurrency: polygonMumbai.nativeCurrency,
  },
  [arbitrum.id]: {
    id: arbitrum.id,
    name: 'Arbitrum',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    explorerUrl: 'https://arbiscan.io',
    nativeCurrency: arbitrum.nativeCurrency,
  },
  [arbitrumSepolia.id]: {
    id: arbitrumSepolia.id,
    name: 'Arbitrum Sepolia',
    rpcUrl: 'https://sepolia-rollup.arbitrum.io/rpc',
    explorerUrl: 'https://sepolia.arbiscan.io',
    nativeCurrency: arbitrumSepolia.nativeCurrency,
  },
  [oec.id]: {
    id: oec.id,
    name: 'OKExChain',
    rpcUrl: 'https://exchainrpc.okex.org',
    explorerUrl: 'https://www.oklink.com/okexchain',
    nativeCurrency: oec.nativeCurrency,
  },
  [oecTestnet.id]: {
    id: oecTestnet.id,
    name: 'OKExChain Testnet',
    rpcUrl: 'https://exchaintestrpc.okex.org',
    explorerUrl: 'https://www.oklink.com/okexchain-test',
    nativeCurrency: oecTestnet.nativeCurrency,
  },
}

// 代币类型配置
export interface TokenType {
  id: string
  name: string
  description: string
  features: string[]
  contractPath: string
}

export const TOKEN_TYPES: TokenType[] = [
  {
    id: 'standard',
    name: '标准代币',
    description: '基础 ERC20 代币，功能简单实用',
    features: ['标准 ERC20', '转账功能', '余额查询', '授权功能'],
    contractPath: 'contracts/Base/1_普通代币.sol',
  },
  {
    id: 'reflow',
    name: '营销回流',
    description: '每笔交易自动回流到营销钱包',
    features: ['营销税', '自动回流', '可配置税率', '标准 ERC20'],
    contractPath: 'contracts/Base/2_营销回流代币.sol',
  },
  {
    id: 'reflow-burn',
    name: '营销回流+底池燃烧',
    description: '营销回流 + 流动性池燃烧双重机制',
    features: ['营销税', '底池燃烧', '自动回流', '可配置税率'],
    contractPath: 'contracts/Base/2_营销回流代币.sol',
  },
  {
    id: 'hold-div',
    name: '持币分红',
    description: '持币者自动获得分红奖励',
    features: ['持币分红', '自动分发', '分红记录', '可配置税率'],
    contractPath: 'contracts/Base/3_持币分红代币.sol',
  },
  {
    id: 'hold-burn',
    name: '持币分红+底池燃烧',
    description: '持币分红 + 流动性池燃烧',
    features: ['持币分红', '底池燃烧', '自动分发', '可配置税率'],
    contractPath: 'contracts/Base/3_持币分红代币.sol',
  },
  {
    id: 'lp-div',
    name: '加池分红（LP分红）',
    description: 'LP 持有者获得特殊分红',
    features: ['LP 分红', '流动性激励', '可配置税率', '标准 ERC20'],
    contractPath: 'contracts/Base/4_LP分红代币.sol',
  },
  {
    id: 'lp-div-burn',
    name: '加池分红+底池燃烧',
    description: 'LP 分红 + 流动性池燃烧',
    features: ['LP 分红', '底池燃烧', '流动性激励', '可配置税率'],
    contractPath: 'contracts/Base/4_LP分红代币.sol',
  },
  {
    id: 'inters',
    name: '持币生息（复利）代币',
    description: '自动复利增长机制',
    features: ['自动复利', '利息计算', '复利记录', '可配置利率'],
    contractPath: 'contracts/Base/9_复利代币.sol',
  },
  {
    id: 'nft-div',
    name: 'NFT分红',
    description: 'NFT 持有者获得代币分红',
    features: ['NFT 分红', 'NFT 快照', '可配置税率', '标准 ERC20'],
    contractPath: 'contracts/Base/7_NFT分红.sol',
  },
  {
    id: 'erc314',
    name: '314代币',
    description: '最新 ERC314 标准代币',
    features: ['ERC314 标准', '高级功能', '优化实现', '标准 ERC20'],
    contractPath: 'contracts/Base/10_314代币.sol',
  },
]

// 常用链列表（用于前端显示）
export const POPULAR_CHAINS = [
  { id: baseSepolia.id, name: 'Base Sepolia (测试网)', icon: '🔵' },
  { id: bscTestnet.id, name: 'BSC Testnet (测试网)', icon: '🟨' },
  { id: sepolia.id, name: 'Sepolia (测试网)', icon: '🔷' },
  { id: oecTestnet.id, name: 'OKExChain Testnet (测试网)', icon: '🟧' },
  { id: base.id, name: 'Base', icon: '🔵' },
  { id: bsc.id, name: 'BSC', icon: '🟨' },
  { id: mainnet.id, name: 'Ethereum', icon: '🔷' },
  { id: polygon.id, name: 'Polygon', icon: '💜' },
  { id: arbitrum.id, name: 'Arbitrum', icon: '🔵' },
  { id: oec.id, name: 'OKExChain', icon: '🟧' },
]
