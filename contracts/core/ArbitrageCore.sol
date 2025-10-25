// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.8.0;

import {IUniswapv2Router02} from "../interfaces/uniswapV2.sol/IUniswapv2Router02.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ArbitrageCore
 * @author 0xlive
 * @notice This is the first version of the arbitrage implementation, and it is only applicable to DEX arbitrage scenarios.
 */
contract ArbitrageCore is Ownable {
    using SafeERC20 for IERC20;

    address private manager;

    constructor(address currentOwner)Ownable(currentOwner){

    }

    modifier onlyManager() {
        _checkManager();
        _;
    }

    function cooking(
        address tokenIn, 
        address tokenOut, 
        uint16 slippage,
        uint128 amountIn
    ) external onlyManager {

    }

    function _checkManager() private view {
        require(msg.sender == manager, "Non manager");
    }

    function getV2Price(
        uint256 amountIn, 
        address[] calldata path
    ) public view returns (uint256){

    }
}