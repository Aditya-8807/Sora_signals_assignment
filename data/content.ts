// All numbers on this page are sample data for illustration, not live market data.

export type Venue = 'CEX' | 'DEX'

export interface Opportunity {
  id: string
  coin: string
  buy: { exchange: string; type: Venue; price: number }
  sell: { exchange: string; type: Venue; price: number }
  network: string
  /** Total fees as % of trade size: trading on both legs + withdrawal + network/gas. */
  feesPct: number
  /** Depth available within the quoted spread, in USD. */
  depthUsd: number
}

export const opportunities: Opportunity[] = [
  { id: 'arb-1', coin: 'SOL', buy: { exchange: 'MEXC', type: 'CEX', price: 182.41 }, sell: { exchange: 'Bybit', type: 'CEX', price: 184.92 }, network: 'Solana', feesPct: 0.31, depthUsd: 18400 },
  { id: 'arb-2', coin: 'PEPE', buy: { exchange: 'Uniswap', type: 'DEX', price: 0.00001184 }, sell: { exchange: 'Gate.io', type: 'CEX', price: 0.00001231 }, network: 'Ethereum', feesPct: 1.42, depthUsd: 6200 },
  { id: 'arb-3', coin: 'ARB', buy: { exchange: 'KuCoin', type: 'CEX', price: 0.9112 }, sell: { exchange: 'OKX', type: 'CEX', price: 0.9208 }, network: 'Arbitrum', feesPct: 0.24, depthUsd: 25100 },
  { id: 'arb-4', coin: 'JUP', buy: { exchange: 'Raydium', type: 'DEX', price: 1.0742 }, sell: { exchange: 'Jupiter', type: 'DEX', price: 1.0921 }, network: 'Solana', feesPct: 0.58, depthUsd: 9800 },
  { id: 'arb-5', coin: 'TON', buy: { exchange: 'Gate.io', type: 'CEX', price: 5.612 }, sell: { exchange: 'Binance', type: 'CEX', price: 5.671 }, network: 'TON', feesPct: 0.29, depthUsd: 31200 },
  { id: 'arb-6', coin: 'CAKE', buy: { exchange: 'PancakeSwap', type: 'DEX', price: 2.381 }, sell: { exchange: 'MEXC', type: 'CEX', price: 2.402 }, network: 'BNB Chain', feesPct: 0.96, depthUsd: 4100 },
]

export const grossPct = (o: Opportunity) => ((o.sell.price - o.buy.price) / o.buy.price) * 100
export const netPct = (o: Opportunity) => grossPct(o) - o.feesPct
export const routeType = (o: Opportunity) => `${o.buy.type} → ${o.sell.type}`

export const cexes = ['Binance', 'OKX', 'Bybit', 'KuCoin', 'Gate.io', 'MEXC', 'Bitget', 'HTX', 'Kraken', 'Coinbase']
export const dexes = ['Uniswap', 'PancakeSwap', 'Raydium', 'Jupiter', 'Curve', 'Orca', 'SushiSwap', 'Aerodrome']
export const networks = ['Ethereum', 'BNB Chain', 'Solana', 'Arbitrum', 'Base', 'Polygon', 'Optimism', 'Avalanche', 'TON', 'Tron']

export const steps = [
  { n: '01', title: 'Scan every venue', body: 'Prices for the same coin are pulled from 19+ centralized and decentralized exchanges and rechecked every few seconds, so a gap that has closed drops off the list.' },
  { n: '02', title: 'Subtract every fee', body: 'Trading fees on both legs, the withdrawal fee and the network fee come off the spread before anything is shown to you.' },
  { n: '03', title: 'Check it can be filled', body: 'Order book depth tells you how much size the gap can actually take before slippage eats the profit.' },
  { n: '04', title: 'Act or get alerted', body: 'Open the execution planner, or let a Telegram, email or webhook alert find you when a pair on your watchlist crosses your threshold.' },
]

export const plans = [
  { name: 'Explorer', price: '$0', period: 'forever', blurb: 'See how arbitrage looks in practice.', features: ['Top 3 opportunities', '2 alerts', 'Telegram alerts', '1 watchlist'], cta: 'Start free', featured: false },
  { name: 'Starter', price: '$29', period: 'per month', blurb: 'For traders acting on spreads every day.', features: ['Full order book depth', 'Unlimited search and filters', 'Email and Telegram alerts', '5 watchlists'], cta: 'Get Starter', featured: true },
  { name: 'Pro', price: '$79', period: 'per month', blurb: 'For traders who automate.', features: ['Everything in Starter', 'Webhook API for alerts', 'Pair trading engine', 'Deep historical charts, unlimited alerts'], cta: 'Go Pro', featured: false },
]

export const faqs = [
  { q: 'What exactly is crypto arbitrage?', a: 'The same coin often trades at slightly different prices on different exchanges. Buying where it is cheaper and selling where it is dearer captures that gap. SoraSignals finds those gaps for you and tells you which ones survive costs.' },
  { q: 'Why is "net profit" lower than the spread?', a: 'A raw spread ignores trading fees on both sides, the withdrawal fee to move the coin and the network (gas) fee. SoraSignals subtracts all of them, so the number you see is closer to what you would keep.' },
  { q: 'Do I need to connect my exchange accounts or API keys?', a: 'No. SoraSignals is an information tool. It never asks for API keys, never holds funds and never places trades for you.' },
  { q: 'Which exchanges and networks are covered?', a: '19+ centralized and decentralized exchanges, including Binance, OKX, Bybit, KuCoin, Gate.io and MEXC. You can also hide exchanges that are not available in your country.' },
  { q: 'How do alerts work?', a: 'Add pairs to your watchlist, set a minimum net profit, and choose Telegram, email or a webhook. You get a message when an opportunity clears your bar.' },
  { q: 'Is any opportunity risk-free?', a: 'No. Prices can move while you transfer, withdrawals can be paused and liquidity can vanish. Depth, network status and spread history are there to help you judge that risk, not remove it.' },
]
