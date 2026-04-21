const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  console.log("🚀 部署到 BSC 测试网...");
  console.log("");
  
  try {
    console.log("正在获取签名者...");
    const [deployer] = await ethers.getSigners();
    console.log("签名者:", deployer.address);
    
    console.log("正在查询余额...");
    const balance = await ethers.provider.getBalance(deployer.address);
    
    console.log("部署者地址:", deployer.address);
    console.log("余额:", ethers.formatEther(balance), "BNB");
    console.log("");
    
    if (balance < ethers.parseEther("0.001")) {
      console.log("⚠️  余额不足！");
      console.log("");
      console.log("💡 请从 BSC 测试网水龙头获取测试 BNB:");
      console.log("   https://testnet.bnbchain.org/faucet-smart");
      console.log("");
      console.log("或者用这个水龙头:");
      console.log("   https://www.bnbchain.org/en/testnet-faucet");
      process.exit(1);
    }
    
    const INITIAL_FEE = ethers.parseEther("0.001");
    const FEE_RECIPIENT = process.env.FEE_RECIPIENT;
    
    console.log("手续费:", ethers.formatEther(INITIAL_FEE), "BNB");
    console.log("手续费接收者:", FEE_RECIPIENT);
    console.log("");
    
    console.log("正在部署 TokenFactoryWithFee...");
    
    const TokenFactory = await ethers.getContractFactory("TokenFactoryWithFee");
    const factory = await TokenFactory.deploy(INITIAL_FEE, FEE_RECIPIENT);
    
    console.log("交易已发送:", factory.deploymentTransaction().hash);
    console.log("等待确认...");
    
    await factory.waitForDeployment();
    
    const factoryAddress = await factory.getAddress();
    
    console.log("");
    console.log("✅ 部署成功！");
    console.log("工厂合约地址:", factoryAddress);
    console.log("");
    console.log("🔍 在区块浏览器查看:");
    console.log(`   https://testnet.bscscan.com/address/${factoryAddress}`);
    console.log("");
    
    const fs = require("fs");
    fs.writeFileSync(
      '/home/agentuser/Coinblast/testnet-deployed.json',
      JSON.stringify({
        network: "bsctest",
        factoryAddress: factoryAddress,
        deployer: deployer.address,
        feeRecipient: FEE_RECIPIENT,
        deploymentFee: ethers.formatEther(INITIAL_FEE)
      }, null, 2)
    );
    
    console.log("📁 结果已保存到 testnet-deployed.json");
    
  } catch (error) {
    console.log("❌ 部署失败:", error.message);
    console.log("完整错误:", error);
    process.exit(1);
  }
}

main();
