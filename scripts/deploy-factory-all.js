const { ethers } = require("hardhat");
const fs = require("fs");
require("dotenv").config();

async function main() {
  const NETWORKS = ["bsc", "arbitrum", "base", "polygon"];
  
  // 配置
  const INITIAL_FEE = ethers.parseEther(process.env.DEPLOYMENT_FEE_ETH || "0.001");
  const FEE_RECIPIENT = process.env.FEE_RECIPIENT;
  
  if (!FEE_RECIPIENT) {
    throw new Error("请设置 FEE_RECIPIENT 环境变量");
  }
  
  console.log("🚀 开始部署工厂合约...");
  console.log("手续费:", ethers.formatEther(INITIAL_FEE), "ETH");
  console.log("手续费接收者:", FEE_RECIPIENT);
  console.log("");
  
  const results = {};
  
  for (const network of NETWORKS) {
    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`🌐 正在部署到 ${network.toUpperCase()}...`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    
    try {
      const hre = require("hardhat");
      await hre.changeNetwork(network);
      
      const [deployer] = await ethers.getSigners();
      const balance = await ethers.provider.getBalance(deployer.address);
      
      console.log("部署者地址:", deployer.address);
      console.log("余额:", ethers.formatEther(balance), "ETH");
      
      if (balance < ethers.parseEther("0.01")) {
        console.log("⚠️  余额可能不足以支付 gas，跳过...");
        results[network] = { success: false, error: "余额不足" };
        continue;
      }
      
      console.log("\n正在部署 TokenFactoryWithFee...");
      
      const TokenFactory = await ethers.getContractFactory("TokenFactoryWithFee");
      const factory = await TokenFactory.deploy(INITIAL_FEE, FEE_RECIPIENT);
      
      console.log("交易已发送，等待确认...");
      await factory.waitForDeployment();
      
      const factoryAddress = await factory.getAddress();
      
      console.log("\n✅ 部署成功！");
      console.log("工厂合约地址:", factoryAddress);
      
      results[network] = {
        success: true,
        address: factoryAddress,
        deployer: deployer.address
      };
      
    } catch (error) {
      console.log("❌ 部署失败:", error.message);
      results[network] = { success: false, error: error.message };
    }
  }
  
  console.log("\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📋 部署结果汇总");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  for (const [network, result] of Object.entries(results)) {
    if (result.success) {
      console.log(`✅ ${network.toUpperCase()}: ${result.address}`);
    } else {
      console.log(`❌ ${network.toUpperCase()}: ${result.error}`);
    }
  }
  
  // 保存结果
  fs.writeFileSync(
    '/home/agentuser/Coinblast/deployed-addresses.json',
    JSON.stringify(results, null, 2)
  );
  
  console.log("\n📁 结果已保存到 deployed-addresses.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
