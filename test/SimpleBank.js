const { expect } = require("chai");
const { ethers } = require("hardhat");
const { anyValue } = require("@nomicfoundation/hardhat-chai-matchers/withArgs");

describe("SimpleBank", function () {
  let simpleBank, owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const SimpleBankFactory = await ethers.getContractFactory("SimpleBank");
    simpleBank = await SimpleBankFactory.deploy();
    await simpleBank.waitForDeployment();
  });

  describe("Deposit", function () {
    it("Should allow deposit and emit event", async function () {
      const depositAmount = ethers.parseEther("1.0");

      await expect(
        simpleBank.connect(addr1).deposit({ value: depositAmount })
      )
        .to.emit(simpleBank, "Deposit")
        .withArgs(addr1.address, depositAmount, anyValue);

      expect(await simpleBank.balances(addr1.address)).to.equal(depositAmount);
    });
  });

  describe("Withdraw", function () {
    it("Should withdraw and emit event", async function () {
      const depositAmount = ethers.parseEther("1.0");
      const withdrawAmount = ethers.parseEther("0.5");

      await simpleBank.connect(addr1).deposit({ value: depositAmount });

      await expect(
        simpleBank.connect(addr1).withdraw(withdrawAmount)
      )
        .to.emit(simpleBank, "Withdrawal")
        .withArgs(addr1.address, withdrawAmount, anyValue);

      expect(await simpleBank.balances(addr1.address)).to.equal(
        ethers.parseEther("0.5")
      );
    });

    it("Should fail if withdrawing more than balance", async function () {
      const depositAmount = ethers.parseEther("1.0");
      const withdrawAmount = ethers.parseEther("1.5");

      await simpleBank.connect(addr1).deposit({ value: depositAmount });

      await expect(
        simpleBank.connect(addr1).withdraw(withdrawAmount)
      ).to.be.revertedWith("Insufficient balance");
    });
  });
});