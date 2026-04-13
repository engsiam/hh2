// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract SimpleBank {

    mapping(address => uint256) public balances;

    // ✅ EVENTS
    event Deposit(address indexed user, uint256 amount, uint256 timestamp);
    event Withdrawal(address indexed user, uint256 amount, uint256 timestamp);

    //
    // 💰 DEPOSIT
    //
    function deposit() external payable {
        require(msg.value > 0, "Amount must be greater than 0");

        balances[msg.sender] += msg.value;

        emit Deposit(msg.sender, msg.value, block.timestamp);
    }

    //
    // 💸 WITHDRAW
    //
    function withdraw(uint256 amount) external {
        require(amount > 0, "Invalid amount");
        require(balances[msg.sender] >= amount, "Insufficient balance");

        balances[msg.sender] -= amount;

        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "Transfer failed");

        emit Withdrawal(msg.sender, amount, block.timestamp);
    }

    //
    // 📊 CONTRACT BALANCE
    //
    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }
}