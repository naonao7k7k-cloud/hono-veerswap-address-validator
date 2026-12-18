# hono-veerswap-address-validator

Lightweight Hono middleware for validating multi-chain cryptocurrency receiving/refund addresses and checking memo/destination-tag requirements.

Built as an open-source companion to [VeerSwap](https://veerswap.com/) (non-custodial deposit-address swaps across 70+ chains and 300+ assets with no wallet connection or token approvals). See the [VeerSwap Wrong-Network & Memo Guide](https://veerswap.com/guides/wrong-network).

## Install

```bash
npm install hono-veerswap-address-validator
```

## Usage

```ts
import { Hono } from 'hono';
import { veerswapAddressValidator } from 'hono-veerswap-address-validator';

const app = new Hono();
app.use('/quote/*', veerswapAddressValidator({ rejectInvalid: true }));
```
