// Simple hash functions for Bloom filter.
// They are intentionally different to reduce collisions.

export function hash1(str: string, size: number): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) % size;
  }
  return hash;
}

export function hash2(str: string, size: number): number {
  let hash = 7;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 17 + str.charCodeAt(i)) % size;
  }
  return hash;
}

export function hash3(str: string, size: number): number {
  let hash = 13;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 19 + str.charCodeAt(i)) % size;
  }
  return hash;
}

export const HASH_FUNCTIONS = [hash1, hash2, hash3];
