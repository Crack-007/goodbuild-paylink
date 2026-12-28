// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title PayLink — minimal on-chain registry for G$ payment requests on Celo.
/// @notice The frontend works fully client-side (links are URL params). Deploying
/// this contract is the optional "deploy to Celo" step that gives the entry an
/// on-chain footprint and unlocks the +30 GoodBuild build credits.
contract PayLink {
    event LinkCreated(
        address indexed creator,
        address indexed recipient,
        uint256 amount,
        string memo,
        string linkId
    );

    /// @notice Record a payment request on-chain.
    function createLink(
        address recipient,
        uint256 amount,
        string calldata memo,
        string calldata linkId
    ) external {
        emit LinkCreated(msg.sender, recipient, amount, memo, linkId);
    }
}
