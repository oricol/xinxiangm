const { ethers } = require("ethers");

// 用户提供的助记词
const mnemonic = "broccoli pepper matter spoon just curious rescue party acquire master ensure corn";

// 直接从助记词创建钱包
const wallet = ethers.Wallet.fromPhrase(mnemonic);

console.log("");
console.log("🔐 助记词派生结果");
console.log("");
console.log("助记词:", mnemonic);
console.log("");
console.log("📋 账户信息:");
console.log("   地址:", wallet.address);
console.log("   私钥:", wallet.privateKey);
console.log("");
console.log("💡 请将私钥复制到 .env 文件的 PRIVATE_KEY 字段");
console.log("");
