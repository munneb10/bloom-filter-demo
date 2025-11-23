import { BloomFilter } from "./BloomFilter";

async function fakeDatabaseLookup(value: string): Promise<boolean> {
  // Simulate DB lookup (expensive)
  return new Promise((resolve) => setTimeout(() => resolve(false), 50));
}

async function benchmark() {
  const bf = new BloomFilter(128);

  bf.insert("muneeb");
  bf.insert("docker");
  bf.insert("redis");
  bf.insert("typescript");

  console.log("Bloom Filter Bit Array:");
  console.log(bf.visualize());

  const tests = ["muneeb", "kafka", "cloud", "docker", "postgres"];

  for (const t of tests) {
    console.log("\nChecking:", t);

    console.time("BloomFilter");
    const bloomResult = bf.mightContain(t);
    console.timeEnd("BloomFilter");

    console.time("DB Lookup");
    const dbResult = await fakeDatabaseLookup(t);
    console.timeEnd("DB Lookup");

    console.log("Bloom:", bloomResult);
    console.log("DB:", dbResult);
  }
}

benchmark();
