const { Wallet, HDNodeWallet, Mnemonic } = require('ethers');
const fs = require('fs');

// 用户提供的助记词和地址
const mnemonicPhrase = "industry file gold unhappy fever outer observe deposit true admit kite lava";
const expectedAddress = "0x9de7Ee673A39bB16109384DFeBb7d636386023cD";

// 从助记词创建钱包
const wallet = HDNodeWallet.fromPhrase(mnemonicPhrase);

const privateKey = wallet.privateKey;
const address = wallet.address;

console.log("🔐 钱包信息:");
console.log(`地址: ${address}`);
console.log(`私钥: ${privateKey.substring(0, 10)}...${privateKey.substring(privateKey.length - 4)}`);
console.log(`匹配预期地址: ${address.toLowerCase() === expectedAddress.toLowerCase()}`);

// 生成 .env 文件内容
const envContent = `# 环境变量配置
# 自动生成

# 你的钱包私钥（用来部署合约）
PRIVATE_KEY=${privateKey}

# 你的钱包地址（用来接收手续费！）
FEE_RECIPIENT=${address}

# Infura API Key（用于以太坊主网和 Sepolia 测试网）
INFURA_API_KEY=

# 部署手续费（单位：ETH）
DEPLOYMENT_FEE_ETH=0.001
`;

// 写入 .env 文件
fs.writeFileSync('/home/agentuser/Coinblast/.env', envContent);

console.log("\n✅ .env 文件已创建！");
