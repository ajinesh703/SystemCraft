export interface ConceptGuide {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  readTime: string;
  summary: string;
  keyPoints: string[];
  exampleFlow: string[];
  tradeOffs: string;
}

export const CONCEPT_GUIDES: ConceptGuide[] = [
  {
    id: 'client-to-server',
    title: 'How a Request Travels: DNS, CDN, Load Balancer & Backend',
    level: 'Beginner',
    readTime: '4 min',
    summary:
      'Every web or mobile request passes through multiple layers before hitting your database. Understanding this path is the foundation of system design.',
    keyPoints: [
      'DNS resolves a human-readable domain (api.example.com) into an IP address.',
      'CDN serves static files (images, JS, CSS) from edge servers near the user.',
      'Load Balancer distributes dynamic API traffic across healthy backend instances.',
      'Stateless application servers process business logic and read/write to caches & databases.',
    ],
    exampleFlow: [
      '1. User opens app -> Browser queries DNS.',
      '2. Static assets load from nearest CDN PoP.',
      '3. API call hits Load Balancer over HTTPS (TLS terminated here).',
      '4. Load Balancer forwards request to App Server #2.',
      '5. App Server checks Redis cache -> falls back to PostgreSQL if miss.',
    ],
    tradeOffs:
      'Each extra hop adds 1–5ms of latency, but dramatically improves reliability, security, and horizontal scalability.',
  },
  {
    id: 'caching-strategies',
    title: 'Caching Strategies: Cache-Aside, Write-Through & Write-Back',
    level: 'Beginner',
    readTime: '5 min',
    summary:
      'Caching stores hot data in fast memory (RAM) like Redis or Memcached so expensive database reads are avoided.',
    keyPoints: [
      'Cache-Aside (Lazy Loading): App checks cache first; on miss, reads DB and populates cache.',
      'Write-Through: App writes to cache and DB synchronously — strong consistency, slower writes.',
      'Write-Back (Write-Behind): App writes to cache only; background worker flushes to DB asynchronously.',
      'Always set a TTL (Time-To-Live) and eviction policy (LRU/LFU) to prevent stale data and OOM.',
    ],
    exampleFlow: [
      '1. Read request arrives for user:42.',
      '2. App checks Redis GET user:42 -> Cache Miss.',
      '3. App queries PostgreSQL SELECT * FROM users WHERE id=42.',
      '4. App stores result in Redis SETEX user:42 300 <json>.',
    ],
    tradeOffs:
      'Cache-Aside is resilient to cache failures but can suffer from cold starts and cache stampedes under high concurrency.',
  },
  {
    id: 'db-scaling',
    title: 'Scaling Databases: Read Replicas, Partitioning & Sharding',
    level: 'Intermediate',
    readTime: '6 min',
    summary:
      'A single database eventually hits CPU, IOPS, or storage limits. Learn when to replicate vs partition vs shard.',
    keyPoints: [
      'Vertical Scaling: Bigger CPU/RAM/SSD — simplest, but hits a hardware ceiling.',
      'Read Replicas: Async copies of Primary DB handle read-heavy workloads (e.g., 90% reads).',
      'Sharding: Horizontal split across multiple independent DBs by a shard key (e.g., user_id % 8).',
      'Consistent Hashing minimizes data movement when adding or removing shards.',
    ],
    exampleFlow: [
      '1. All writes (INSERT/UPDATE) go to Primary DB.',
      '2. Primary streams WAL/binlog to Read Replicas.',
      '3. Analytics and feed reads route to Read Replicas.',
      '4. When writes exceed 1 node, shard users by hash(user_id).',
    ],
    tradeOffs:
      'Sharding unlocks massive write scale, but cross-shard JOINs and distributed ACID transactions become much harder.',
  },
  {
    id: 'async-messaging',
    title: 'Event-Driven Architecture: Queues vs Pub/Sub vs Kafka',
    level: 'Intermediate',
    readTime: '5 min',
    summary:
      'Asynchronous messaging decouples services, smooths traffic spikes, and prevents slow downstream tasks from blocking user requests.',
    keyPoints: [
      'Point-to-Point Queue (SQS/RabbitMQ): Each message is processed by one worker.',
      'Pub/Sub (Kafka/SNS): Multiple independent consumer groups receive the same event.',
      'Dead Letter Queue (DLQ): Captures poison-pill messages after max retries.',
      'Idempotent consumers ensure duplicate message deliveries do not corrupt state.',
    ],
    exampleFlow: [
      '1. Order Service commits order to DB and publishes OrderPlaced to Kafka.',
      '2. API immediately returns 201 Created to the user.',
      '3. Email Worker, Inventory Worker, and Analytics each consume OrderPlaced independently.',
    ],
    tradeOffs:
      'Improves resilience and decoupling, at the cost of eventual consistency and harder end-to-end debugging (solved with Distributed Tracing).',
  },
  {
    id: 'cap-theorem',
    title: 'CAP Theorem & Consistency Models',
    level: 'Advanced',
    readTime: '5 min',
    summary:
      'In a distributed data store, when a network partition (P) occurs, you must choose between Consistency (C) and Availability (A).',
    keyPoints: [
      'CP Systems (e.g., PostgreSQL, etcd, ZooKeeper): Reject writes or reads on minority side to avoid stale data.',
      'AP Systems (e.g., Cassandra, DynamoDB): Stay available on all nodes, reconciling conflicts later (eventual consistency).',
      'PACELC extends CAP: Even without partitions, trade off Latency (L) vs Consistency (C).',
    ],
    exampleFlow: [
      '1. Network split isolates Node A and Node B.',
      '2. CP system blocks writes to Node B so balances never diverge.',
      '3. AP system accepts writes on both and resolves with Last-Write-Wins or CRDTs.',
    ],
    tradeOffs:
      'Use strong consistency (CP) for financial ledgers and inventory; use eventual consistency (AP) for social feeds, likes, and analytics.',
  },
];
