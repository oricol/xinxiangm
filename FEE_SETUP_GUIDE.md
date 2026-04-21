# 🚀 手续费系统部署指南

## 💰 手续费机制说明

好消息！手续费系统已经准备好了！

### 📋 核心特性

1. **部署手续费**：用户每次创建代币都需要支付手续费
2. **直接转账**：手续费通过合约直接转到你的钱包
3. **可配置**：你可以随时调整手续费金额
4. **多链支持**：在任何 EVM 链上都可以使用

---

## 🔧 部署步骤

### 第一步：部署工厂合约

创建一个部署脚本：

```javascript
// scripts/deploy-factory.js
const { ethers } = require("hardhat");

async function main() {
  // 1. 设置初始手续费：0.001 ETH (1000000000000000 wei)
  const INITIAL_FEE = ethers.parseEther("0.001");
  
  // 2. 设置手续费接收地址（改成你的钱包地址！）
  const FEE_RECIPIENT = "0xYOUR_WALLET_ADDRESS_HERE";
  
  console.log("正在部署 TokenFactoryWithFee...");
  console.log("初始手续费:", ethers.formatEther(INITIAL_FEE), "ETH");
  console.log("手续费接收者:", FEE_RECIPIENT);
  
  const TokenFactory = await ethers.getContractFactory("TokenFactoryWithFee");
  const factory = await TokenFactory.deploy(INITIAL_FEE, FEE_RECIPIENT);
  
  await factory.waitForDeployment();
  const factoryAddress = await factory.getAddress();
  
  console.log("✅ 工厂合约部署成功！");
  console.log("工厂合约地址:", factoryAddress);
  
  // 3. 保存这个地址！更新前端代码！
  console.log("\n⚠️  请更新 lib/contractArtifacts.ts 中的 FACTORY_CONTRACT_ADDRESS");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

### 第二步：部署到目标链

```bash
# 部署到 BSC
npx hardhat run scripts/deploy-factory.js --network bsc

# 部署到以太坊
npx hardhat run scripts/deploy-factory.js --network ethereum

# 部署到 Arbitrum
npx hardhat run scripts/deploy-factory.js --network arbitrum
```

### 第三步：更新前端配置

编辑 `lib/contractArtifacts.ts`：

```typescript
// 填入你部署的工厂合约地址
export const FACTORY_CONTRACT_ADDRESS = '0xYOUR_DEPLOYED_FACTORY_ADDRESS';
```

---

## 💰 手续费如何到你的钱包？

### 机制说明

```
用户创建代币
    ↓
调用工厂合约 createStandardToken()
    ↓
用户发送 ETH (包含手续费)
    ↓
合约验证手续费足够
    ↓
合约自动将手续费转到 feeRecipient（你的钱包！）
    ↓
合约部署代币给用户
    ↓
✅ 完成！手续费已经在你钱包里了！
```

### 关键点

✅ **自动到账**：不需要你手动提取，合约自动转账  
✅ **即时到账**：用户确认交易后立即到账  
✅ **链上可查**：所有交易都在区块浏览器上可见  

---

## 🔧 管理手续费

### 查看当前手续费

```solidity
// 调用工厂合约的 deploymentFee() 函数
uint256 currentFee = factory.deploymentFee();
```

### 修改手续费（只有你能做！）

```javascript
// 用 ethers.js 修改手续费
async function setNewFee(newFeeInEth) {
  const factory = await ethers.getContractAt("TokenFactoryWithFee", factoryAddress);
  const tx = await factory.setDeploymentFee(ethers.parseEther(newFeeInEth));
  await tx.wait();
  console.log("手续费已更新为:", newFeeInEth, "ETH");
}

// 改成 0.005 ETH
setNewFee("0.005");
```

### 修改手续费接收地址

```javascript
async function setFeeRecipient(newAddress) {
  const factory = await ethers.getContractAt("TokenFactoryWithFee", factoryAddress);
  const tx = await factory.setFeeRecipient(newAddress);
  await tx.wait();
  console.log("手续费接收者已更新为:", newAddress);
}
```

---

## 📊 收入统计

### 查看所有创建的代币

```javascript
async function getAllTokens() {
  const factory = await ethers.getContractAt("TokenFactoryWithFee", factoryAddress);
  const tokens = await factory.getAllTokens();
  
  console.log("总代币数:", tokens.length);
  tokens.forEach((token, index) => {
    console.log(`${index + 1}. ${token.name} (${token.symbol})`);
    console.log(`   创建者: ${token.creator}`);
    console.log(`   手续费: ${ethers.formatEther(token.feePaid)} ETH`);
  });
}
```

---

## 🎯 快速开始（推荐方案）

### 最简单的方案：先在测试网试试

1. **部署到 BSC 测试网**
2. **用测试钱包试几次**
3. **看到手续费进账了，再部署主网**

### 需要我帮你做什么？

1. 创建完整的部署脚本？
2. 帮你部署到特定的链？
3. 创建一个后台仪表盘查看收入？

---

## ⚡ 总结

| 问题 | 答案 |
|------|------|
| 手续费会到我钱包吗？ | ✅ 会！自动直接到账 |
| 需要手动提取吗？ | ❌ 不需要，合约自动转 |
| 可以改手续费吗？ | ✅ 可以，随时改 |
| 可以看到谁付的吗？ | ✅ 链上全透明 |

**放心吧！这个系统完全没问题！** 🎉
