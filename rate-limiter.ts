import type { Request, Response, NextFunction } from "express";

interface TokenBucket {
  tokens: number;      
  lastUpdated: number; 
}

const ipBuckets = new Map<string, TokenBucket>();
export const rateLimiter = (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip || "127.0.0.1"; 
  const now = Date.now();
  console.log(ip); 
  const WINDOW_SIZE_IN_MS = 61 * 1000; 
  const MAX_TOKENS = 5;
  
  if (!ipBuckets.has(ip)) {
    ipBuckets.set(ip, { tokens: MAX_TOKENS, lastUpdated: now });
  }

  const bucket = ipBuckets.get(ip)!; 
  const timePassed = now - bucket.lastUpdated;
  const tokensToAdd = (timePassed / WINDOW_SIZE_IN_MS) * MAX_TOKENS;
  

  bucket.tokens = Math.min(tokensToAdd + bucket.tokens , MAX_TOKENS);
  
  bucket.lastUpdated = now;

  
  if (bucket.tokens >= 1) {
    bucket.tokens -= 1; 
    next();
  } else {
    res.status(429).send("Too Many Requests");
  } 
};
