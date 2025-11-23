import { HASH_FUNCTIONS } from "./hash";

export class BloomFilter {
  private size: number;
  private bitArray: number[];

  constructor(size = 128) {
    this.size = size;
    this.bitArray = Array(size).fill(0);
  }

  insert(value: string) {
    for (const hashFn of HASH_FUNCTIONS) {
      const index = hashFn(value, this.size);
      this.bitArray[index] = 1;
    }
  }

  mightContain(value: string): boolean {
    for (const hashFn of HASH_FUNCTIONS) {
      const index = hashFn(value, this.size);
      if (this.bitArray[index] === 0) {
        return false; // Definitely not present
      }
    }
    return true; // Might be present
  }

  visualize(): string {
    return this.bitArray.join("");
  }
}
