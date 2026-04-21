// 这是一个示例部署脚本，展示如何真正部署智能合约
// 运行方式: npx hardhat run scripts/deploy.ts --network baseSepolia

import { ethers } from "hardhat"

async function main() {
  console.log("🚀 开始部署智能合约...")

  // 获取部署者账户
  const [deployer] = await ethers.getSigners()
  console.log("👤 部署者地址:", deployer.address)
  console.log("💰 部署者余额:", (await deployer.getBalance()).toString())

  // 部署代币工厂合约
  console.log("\n📦 部署 TokenFactory 合约...")
  const TokenFactory = await ethers.getContractFactory("TokenFactory")
  const tokenFactory = await TokenFactory.deploy()
  await tokenFactory.deployed()
  console.log("✅ TokenFactory 部署成功:", tokenFactory.address)

  // 使用工厂创建一个标准代币（示例）
  console.log("\n🪙 创建示例代币...")
  const tx = await tokenFactory.createStandardToken(
    "My Test Token",  // 代币名称
    "MTT",             // 代币符号
    18,                // 小数位数
    1000000            // 总供应量
  )

  const receipt = await tx.wait()
  console.log("✅ 代币创建成功！交易哈希:", receipt.transactionHash)

  // 解析事件获取代币地址
  const event = receipt.events?.find((e: any) => e.event === "TokenCreated")
  if (event?.args) {
    console.log("🎯 代币地址:", event.args.tokenAddress)
    console.log("📝 代币名称:", event.args.name)
    console.log("🏷️  代币符号:", event.args.symbol)
  }

  console.log("\n🎉 部署完成！")
  console.log("📊 Gas 消耗:", receipt.gasUsed.toString())
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ 部署失败:", error)
    process.exit(1)
  })
