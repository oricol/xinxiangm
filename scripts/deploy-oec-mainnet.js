const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  console.log("");
  console.log("🚀".repeat(50));
  console.log("");
  console.log("                🎉 OEC 主网部署 🎉");
  console.log("");
  console.log("🚀".repeat(50));
  console.log("");

  const [deployer] = await ethers.getSigners();
  const balance = await ethers.provider.getBalance(deployer.address);

  console.log("📋 部署信息:");
  console.log("   部署者地址:", deployer.address);
  console.log("   余额:", ethers.formatEther(balance), "OKT");
  console.log("");

  const INITIAL_FEE = ethers.parseEther(process.env.DEPLOYMENT_FEE_ETH || "0.02");
  const FEE_RECIPIENT = process.env.FEE_RECIPIENT;

  console.log("💰 手续费配置:");
  console.log("   部署手续费:", ethers.formatEther(INITIAL_FEE), "OKT");
  console.log("   手续费接收者:", FEE_RECIPIENT);
  console.log("");

  if (!FEE_RECIPIENT) {
    console.log("❌ 错误：FEE_RECIPIENT 未设置！");
    process.exit(1);
  }

  if (balance < ethers.parseEther("0.005")) {
    console.log("⚠️  余额不足！需要至少 0.005 OKT 用于 gas");
    console.log("");
    console.log("💡 请往这个地址充值 OKT:", deployer.address);
    process.exit(1);
  }

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("正在部署 TokenFactoryWithFee 工厂合约...");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("");

  const TokenFactory = await ethers.getContractFactory("TokenFactoryWithFee");
  const factory = await TokenFactory.deploy(INITIAL_FEE, FEE_RECIPIENT);

  console.log("✅ 交易已发送！");
  console.log("   交易哈希:", factory.deploymentTransaction().hash);
  console.log("");
  console.log("⏳ 等待确认...");
  console.log("");

  await factory.waitForDeployment();

  const factoryAddress = await factory.getAddress();

  console.log("🚀".repeat(50));
  console.log("");
  console.log("                    ✅ 部署成功！");
  console.log("");
  console.log("🚀".repeat(50));
  console.log("");
  console.log("📋 部署结果:");
  console.log("");
  console.log("   工厂合约地址:", factoryAddress);
  console.log("   部署者:", deployer.address);
  console.log("   手续费接收者:", FEE_RECIPIENT);
  console.log("   部署手续费:", ethers.formatEther(INITIAL_FEE), "OKT");
  console.log("");
  console.log("🔍 区块浏览器:");
  console.log(`   https://www.oklink.com/okexchain/address/${factoryAddress}`);
  console.log("");

  const fs = require("fs");
  const result = {
    network: "OEC Mainnet",
    factoryAddress: factoryAddress,
    deployer: deployer.address,
    feeRecipient: FEE_RECIPIENT,
    deploymentFee: ethers.formatEther(INITIAL_FEE),
    txHash: factory.deploymentTransaction().hash,
    timestamp: new Date().toISOString()
  };

  fs.writeFileSync(
    '/home/agentuser/Coinblast/oec-mainnet-deployed.json',
    JSON.stringify(result, null, 2)
  );

  console.log("📁 结果已保存到: oec-mainnet-deployed.json");
  console.log("");
  console.log("🎉".repeat(20));
  console.log("🎉 恭喜！OEC 主网部署完成！");
  console.log("🎉".repeat(20));
  console.log("");
  console.log("💡 下一步:");
  console.log("   1. 更新 lib/contractArtifacts.ts 中的工厂地址");
  console.log("   2. 开始让用户创建代币并收手续费！");
  console.log("");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.log("");
    console.log("❌ 部署失败!");
    console.log("");
    console.log("错误信息:", error.message);
    console.log("");
    console.log("完整错误:", error);
    process.exit(1);
  });
