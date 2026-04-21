// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// 标准 ERC20 代币接口
interface IERC20 {
    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function allowance(address owner, address spender) external view returns (uint256);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}

// 标准 ERC20 实现
contract StandardToken is IERC20 {
    mapping(address => uint256) private _balances;
    mapping(address => mapping(address => uint256)) private _allowances;
    
    uint256 private _totalSupply;
    string private _name;
    string private _symbol;
    uint8 private _decimals;
    
    address public owner;
    
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
    
    modifier onlyOwner() {
        require(owner == msg.sender, "Only owner can call this function");
        _;
    }
    
    constructor(
        string memory name_,
        string memory symbol_,
        uint8 decimals_,
        uint256 totalSupply_
    ) {
        _name = name_;
        _symbol = symbol_;
        _decimals = decimals_;
        owner = msg.sender;
        
        _mint(msg.sender, totalSupply_);
    }
    
    function name() public view returns (string memory) {
        return _name;
    }
    
    function symbol() public view returns (string memory) {
        return _symbol;
    }
    
    function decimals() public view returns (uint8) {
        return _decimals;
    }
    
    function totalSupply() public view returns (uint256) {
        return _totalSupply;
    }
    
    function balanceOf(address account) public view returns (uint256) {
        return _balances[account];
    }
    
    function transfer(address recipient, uint256 amount) public returns (bool) {
        _transfer(msg.sender, recipient, amount);
        return true;
    }
    
    function allowance(address owner, address spender) public view returns (uint256) {
        return _allowances[owner][spender];
    }
    
    function approve(address spender, uint256 amount) public returns (bool) {
        _approve(msg.sender, spender, amount);
        return true;
    }
    
    function transferFrom(address sender, address recipient, uint256 amount) public returns (bool) {
        _spendAllowance(sender, msg.sender, amount);
        _transfer(sender, recipient, amount);
        return true;
    }
    
    function _transfer(address sender, address recipient, uint256 amount) internal {
        require(sender != address(0), "Transfer from zero address");
        require(recipient != address(0), "Transfer to zero address");
        require(_balances[sender] >= amount, "Insufficient balance");
        
        _balances[sender] -= amount;
        _balances[recipient] += amount;
        
        emit Transfer(sender, recipient, amount);
    }
    
    function _mint(address account, uint256 amount) internal {
        require(account != address(0), "Mint to zero address");
        
        _totalSupply += amount;
        _balances[account] += amount;
        
        emit Transfer(address(0), account, amount);
    }
    
    function _approve(address owner, address spender, uint256 amount) internal {
        require(owner != address(0), "Approve from zero address");
        require(spender != address(0), "Approve to zero address");
        
        _allowances[owner][spender] = amount;
        
        emit Approval(owner, spender, amount);
    }
    
    function _spendAllowance(address owner, address spender, uint256 amount) internal {
        uint256 currentAllowance = _allowances[owner][spender];
        require(currentAllowance >= amount, "Insufficient allowance");
        
        _approve(owner, spender, currentAllowance - amount);
    }
    
    function transferOwnership(address newOwner) public onlyOwner {
        require(newOwner != address(0), "New owner is zero address");
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }
    
    function renounceOwnership() public onlyOwner {
        emit OwnershipTransferred(owner, address(0));
        owner = address(0);
    }
}

// 带手续费的代币工厂合约
contract TokenFactoryWithFee {
    event TokenCreated(
        address indexed tokenAddress,
        address indexed creator,
        string name,
        string symbol,
        uint8 decimals,
        uint256 totalSupply,
        uint256 feePaid
    );
    
    event FeeCollected(
        address indexed collector,
        uint256 amount
    );
    
    event FeeUpdated(
        uint256 oldFee,
        uint256 newFee
    );
    
    event FeeRecipientUpdated(
        address oldRecipient,
        address newRecipient
    );
    
    struct TokenInfo {
        address tokenAddress;
        string name;
        string symbol;
        uint8 decimals;
        uint256 totalSupply;
        address creator;
        uint256 createdAt;
        uint256 feePaid;
    }
    
    // 平台所有者（可以提现和修改配置）
    address public immutable platformOwner;
    
    // 手续费接收地址（可以是平台所有者或另一个地址）
    address public feeRecipient;
    
    // 部署手续费（单位：wei）
    uint256 public deploymentFee;
    
    TokenInfo[] public allTokens;
    mapping(address => TokenInfo[]) public tokensByCreator;
    
    modifier onlyPlatformOwner() {
        require(msg.sender == platformOwner, "Only platform owner");
        _;
    }
    
    constructor(uint256 _initialFee, address _feeRecipient) {
        platformOwner = msg.sender;
        feeRecipient = _feeRecipient;
        deploymentFee = _initialFee;
    }
    
    // 创建代币（需要支付手续费）
    function createStandardToken(
        string memory name,
        string memory symbol,
        uint8 decimals,
        uint256 totalSupply
    ) external payable returns (address) {
        // 检查手续费
        require(msg.value >= deploymentFee, "Insufficient fee");
        
        // 计算实际供应量（考虑小数位）
        uint256 actualSupply = totalSupply * (10 ** uint256(decimals));
        
        // 部署代币合约
        StandardToken token = new StandardToken(
            name,
            symbol,
            decimals,
            actualSupply
        );
        
        // 转移代币所有权给创建者
        token.transferOwnership(msg.sender);
        
        // 保存代币信息
        TokenInfo memory info = TokenInfo({
            tokenAddress: address(token),
            name: name,
            symbol: symbol,
            decimals: decimals,
            totalSupply: totalSupply,
            creator: msg.sender,
            createdAt: block.timestamp,
            feePaid: deploymentFee
        });
        
        allTokens.push(info);
        tokensByCreator[msg.sender].push(info);
        
        // 发送手续费给接收者
        (bool sent, ) = feeRecipient.call{value: deploymentFee}("");
        require(sent, "Failed to send fee");
        
        // 退还多余的手续费
        if (msg.value > deploymentFee) {
            (bool refunded, ) = msg.sender.call{value: msg.value - deploymentFee}("");
            require(refunded, "Failed to refund excess fee");
        }
        
        emit TokenCreated(
            address(token),
            msg.sender,
            name,
            symbol,
            decimals,
            totalSupply,
            deploymentFee
        );
        
        emit FeeCollected(feeRecipient, deploymentFee);
        
        return address(token);
    }
    
    // 更新手续费（只有平台所有者）
    function setDeploymentFee(uint256 _newFee) external onlyPlatformOwner {
        uint256 oldFee = deploymentFee;
        deploymentFee = _newFee;
        emit FeeUpdated(oldFee, _newFee);
    }
    
    // 更新手续费接收地址（只有平台所有者）
    function setFeeRecipient(address _newRecipient) external onlyPlatformOwner {
        require(_newRecipient != address(0), "Invalid recipient");
        address oldRecipient = feeRecipient;
        feeRecipient = _newRecipient;
        emit FeeRecipientUpdated(oldRecipient, _newRecipient);
    }
    
    // 提取合约中剩余的 ETH（以防万一）
    function withdraw() external onlyPlatformOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No balance to withdraw");
        (bool sent, ) = platformOwner.call{value: balance}("");
        require(sent, "Withdrawal failed");
    }
    
    // 查询所有代币
    function getAllTokens() external view returns (TokenInfo[] memory) {
        return allTokens;
    }
    
    // 查询用户创建的代币
    function getTokensByCreator(address creator) external view returns (TokenInfo[] memory) {
        return tokensByCreator[creator];
    }
    
    // 获取代币数量
    function getTokenCount() external view returns (uint256) {
        return allTokens.length;
    }
}
