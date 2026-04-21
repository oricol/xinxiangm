const { ethers } = require("ethers");
require("dotenv").config();

// RPC 端点
const RPC_URLS = {
  bsc: "https://bsc-dataseed.binance.org/",
  bsctest: "https://data-seed-prebsc-1-s1.binance.org:8545/",
  ethereum: "https://eth.llamarpc.com",
  sepolia: "https://rpc.sepolia.org",
  base: "https://mainnet.base.org",
  arbitrum: "https://arb1.arbitrum.io/rpc",
  polygon: "https://polygon-rpc.com"
};

const WALLET_ADDRESS = process.env.FEE_RECIPIENT;

async function checkBalances() {
  console.log("🔍 检查钱包余额...");
  console.log("钱包地址:", WALLET_ADDRESS);
  console.log("");
  
  const results = {};
  
  for (const [network, rpcUrl] of Object.entries(RPC_URLS)) {
    try {
      const provider = new ethers.JsonRpcProvider(rpcUrl);
      const balance = await provider.getBalance(WALLET_ADDRESS);
      const balanceEth = ethers.formatEther(balance);
      
      results[network] = {
        balance: balanceEth,
        hasFunds: balance > ethers.parseEther("0.001")
      };
      
      const status = results[network].hasFunds ? "✅" : "❌";
      console.log(`${status} ${network.padEnd(12)}: ${balanceEth} ETH`);
      
    } catch (error) {
      console.log(`❌ ${network.padEnd(12)}: 无法连接 - ${error.message}`);
      results[network] = { error: error.message };
    }
  }
  
  console.log("\n💡 建议:");
  console.log("- 有余额的链可以直接部署");
  console.log("- 没有余额的链需要先充值");
}

checkBalances();
