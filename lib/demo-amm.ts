export type Pool = {
  id: string;
  tokenA: string;
  tokenB: string;
  reserveA: number;
  reserveB: number;
  feeBps: number; // e.g. 30 = 0.30%
};

export function quoteSwap(pool: Pool, amountIn: number, inToken: "A" | "B") {
  const fee = 1 - pool.feeBps / 10_000;
  const x = inToken === "A" ? pool.reserveA : pool.reserveB;
  const y = inToken === "A" ? pool.reserveB : pool.reserveA;

  const amountInWithFee = amountIn * fee;
  const newX = x + amountInWithFee;
  const newY = (x * y) / newX;
  const amountOut = y - newY;

  return Math.max(0, amountOut);
}

export function addLiquidity(pool: Pool, addA: number, addB: number): Pool {
  return {
    ...pool,
    reserveA: pool.reserveA + Math.max(0, addA),
    reserveB: pool.reserveB + Math.max(0, addB),
  };
}
