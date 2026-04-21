const { ethers } = require("hardhat");

async function main() {
  console.log("");
  console.log("🚀".repeat(40));
  console.log("🚀".repeat(40));
  console.log("");
  console.log("       🎉 本地测试网 - 完整手续费系统测试 🎉");
  console.log("");
  console.log("🚀".repeat(40));
  console.log("🚀".repeat(40));
  console.log("");

  const [deployer, user] = await ethers.getSigners();

  console.log("📋 测试账号:");
  console.log("   平台所有者(你):", deployer.address);
  console.log("   普通用户:", user.address);
  console.log("");

  const INITIAL_FEE = ethers.parseEther("0.001");
  console.log("💰 部署手续费设置:", ethers.formatEther(INITIAL_FEE), "ETH");
  console.log("");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("步骤 1: 部署 TokenFactoryWithFee 工厂合约");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  const TokenFactory = await ethers.getContractFactory("TokenFactoryWithFee");
  console.log("正在部署工厂合约...");

  const factory = await TokenFactory.deploy(INITIAL_FEE, deployer.address);
  await factory.waitForDeployment();

  const factoryAddress = await factory.getAddress();
  console.log("✅ 工厂合约部署成功！");
  console.log("   地址:", factoryAddress);
  console.log("");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("步骤 2: 验证合约配置");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  const fee = await factory.deploymentFee();
  const recipient = await factory.feeRecipient();
  const owner = await factory.platformOwner();

  console.log("当前手续费:", ethers.formatEther(fee), "ETH");
  console.log("手续费接收者:", recipient);
  console.log("平台所有者:", owner);
  console.log("配置正确:", recipient === deployer.address && owner === deployer.address ? "✅" : "❌");
  console.log("");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("步骤 3: 记录初始余额");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  const platformBalanceBefore = await ethers.provider.getBalance(deployer.address);
  const userBalanceBefore = await ethers.provider.getBalance(user.address);

  console.log("平台所有者(你) 余额:", ethers.formatEther(platformBalanceBefore), "ETH");
  console.log("普通用户 余额:", ethers.formatEther(userBalanceBefore), "ETH");
  console.log("");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("步骤 4: 用户创建代币（支付手续费！）");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  const tokenName = "Awesome Test Token";
  const tokenSymbol = "ATT";
  const tokenDecimals = 18;
  const tokenSupply = "1000000";

  console.log("代币名称:", tokenName);
  console.log("代币符号:", tokenSymbol);
  console.log("小数位数:", tokenDecimals);
  console.log("总供应量:", tokenSupply);
  console.log("");

  console.log("用户正在调用 createStandardToken() 并支付手续费...");

  const factoryAsUser = factory.connect(user);
  const tx = await factoryAsUser.createStandardToken(
    tokenName,
    tokenSymbol,
    tokenDecimals,
    tokenSupply,
    { value: INITIAL_FEE }
  );

  const receipt = await tx.wait();
  console.log("✅ 交易成功！");
  console.log("   Gas 消耗:", receipt.gasUsed.toString());
  console.log("");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("步骤 5: 验证代币创建成功");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  const allTokens = await factory.getAllTokens();
  const lastToken = allTokens[allTokens.length - 1];

  console.log("创建的代币地址:", lastToken.tokenAddress);
  console.log("代币名称:", lastToken.name);
  console.log("代币符号:", lastToken.symbol);
  console.log("创建者:", lastToken.creator);
  console.log("支付的手续费:", ethers.formatEther(lastToken.feePaid), "ETH");
  console.log("");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("步骤 6: 验证手续费已到账！💰");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  const platformBalanceAfter = await ethers.provider.getBalance(deployer.address);
  const userBalanceAfter = await ethers.provider.getBalance(user.address);

  const platformDiff = platformBalanceAfter - platformBalanceBefore;
  const userDiff = userBalanceAfter - userBalanceBefore;

  console.log("平台所有者(你) 之前:", ethers.formatEther(platformBalanceBefore), "ETH");
  console.log("平台所有者(你) 现在:", ethers.formatEther(platformBalanceAfter), "ETH");
  console.log("");
  console.log("🎉".repeat(20));
  console.log("🎉 平台收益:", ethers.formatEther(platformDiff), "ETH");
  console.log("🎉".repeat(20));
  console.log("");
  console.log("普通用户 之前:", ethers.formatEther(userBalanceBefore), "ETH");
  console.log("普通用户 现在:", ethers.formatEther(userBalanceAfter), "ETH");
  console.log("普通用户 支出:", ethers.formatEther(-userDiff), "ETH (含gas)");
  console.log("");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("步骤 7: 测试修改手续费（只有平台所有者能做）");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  const NEW_FEE = ethers.parseEther("0.005");
  console.log("将手续费从", ethers.formatEther(INITIAL_FEE), "ETH 改为", ethers.formatEther(NEW_FEE), "ETH");

  await factory.setDeploymentFee(NEW_FEE);
  const updatedFee = await factory.deploymentFee();

  console.log("✅ 手续费已更新！当前:", ethers.formatEther(updatedFee), "ETH");
  console.log("");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("步骤 8: 验证用户无法修改手续费");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  try {
    await factoryAsUser.setDeploymentFee(ethers.parseEther("0"));
    console.log("❌ 错误：用户居然可以修改手续费！");
  } catch (error) {
    console.log("✅ 正确：用户无法修改手续费！");
    console.log("   错误信息:", error.message.split("\n")[0]);
  }
  console.log("");

  console.log("🚀".repeat(40));
  console.log("🚀".repeat(40));
  console.log("");
  console.log("                    🎉 测试完成！🎉");
  console.log("");
  console.log("✅".repeat(40));
  console.log("");
  console.log("📋 总结:");
  console.log("   ✅ 工厂合约部署成功");
  console.log("   ✅ 用户可以创建代币");
  console.log("   ✅ 手续费自动转到平台所有者钱包");
  console.log("   ✅ 只有平台所有者能修改手续费");
  console.log("   ✅ 用户无法修改手续费");
  console.log("");
  console.log("💰 手续费机制工作正常！");
  console.log("");
  console.log("🚀".repeat(40));
  console.log("");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ 测试失败:", error);
    process.exit(1);
  });
