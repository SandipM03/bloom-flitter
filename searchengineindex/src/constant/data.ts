export interface ShardConfig {
  shardId: string;
  capacity: number;
  errorRate: number;
  

}
export const INDEXED_TERMS = [
  "typescript",
  "bloom-filter",
  "indexing",
  "distributed-systems",
  "sharding",
  "hashing",
  "metadata",
  "crawler",
  "database",
  "algorithm",
  "murmurhash",
  "scalability",
  "latency",
  "throughput",
  "backend"
];

export const TEST_QUERIES = [
  { term: "typescript", expectedExists: true },
  { term: "indexing", expectedExists: true },
  { term: "sharding", expectedExists: true },
  { term: "blockchain", expectedExists: false },
  { term: "machine-learning", expectedExists: false },
  { term: "frontend", expectedExists: false },
  { term: "react", expectedExists: false },
  { term: "algorithm", expectedExists: true }
];

export const SHARD_CONFIG = {
  shardId: "us-east-1-a",
  capacity: 1000,
  errorRate: 0.01
};