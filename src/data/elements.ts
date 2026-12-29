import type { ElementCategory, LearningContent, SystemElementDef, NodeKind } from '@/types/diagram';

export const ELEMENT_CATEGORIES: ElementCategory[] = [
  'Client & User Components',
  'Load Balancing & Traffic Management',
  'Backend & Application Services',
  'Databases & Storage',
  'Messaging & Event-Driven Architecture',
  'Networking & Communication',
  'Cloud Infrastructure',
  'Monitoring & Security',
  'Data Processing & Analytics',
  'System Architecture Blocks',
];

const DETAILED_LEARNING: Record<string, LearningContent> = {
  redis: {
    definition: 'Redis is an open-source, in-memory key-value data structure store used as a cache, database, and message broker.',
    whatItDoes: 'Stores frequently accessed data in RAM with sub-millisecond read/write latency, supporting strings, hashes, lists, sets, and sorted sets.',
    whyUsed: 'Eliminates repetitive expensive database queries, dramatically reduces response latency, and supports distributed locking and rate limiting.',
    howItWorks: [
      'Application receives an incoming request.',
      'Application checks Redis first for the requested key (Cache-Aside).',
      'If a cache hit occurs, Redis returns the value in < 1ms.',
      'On a cache miss, the application queries the primary database.',
      'The result is written back to Redis with a TTL (Time-To-Live) for future requests.',
    ],
    advantages: ['Sub-millisecond latency', 'Rich data structures (Sorted Sets, HyperLogLog)', 'Atomic operations and Lua scripting', 'Built-in replication & clustering'],
    disadvantages: ['Limited by RAM capacity & cost', 'Data loss risk if persistence (RDB/AOF) is disabled', 'Cache invalidation complexity'],
    realWorldExamples: ['Session management', 'API response caching', 'Rate limiting counters', 'Real-time gaming leaderboards'],
    whenToUse: 'Use when read throughput is high, latency must stay under a few milliseconds, or you need ephemeral shared state across stateless servers.',
    interviewQuestions: [
      { q: 'How do you handle cache stampede / thundering herd in Redis?', a: 'Use mutex/distributed locks on cache miss, probabilistic early expiration, or request coalescing.' },
      { q: 'What is the difference between RDB and AOF persistence?', a: 'RDB takes point-in-time snapshots; AOF logs every write operation for higher durability at slightly higher disk overhead.' },
    ],
  },
  'load-balancer': {
    definition: 'A Load Balancer distributes incoming network or application traffic across multiple backend servers.',
    whatItDoes: 'Acts as a single entry point that routes requests to healthy backend instances using algorithms like Round Robin, Least Connections, or IP Hash.',
    whyUsed: 'Prevents any single server from becoming a bottleneck, enables horizontal scaling, and provides high availability via health checks.',
    howItWorks: [
      'Client sends a request to the Load Balancer public IP/DNS.',
      'Load Balancer terminates TLS (optional) and inspects headers/IP.',
      'Health checks continuously verify which backend servers are alive.',
      'Traffic is forwarded to a healthy server based on the configured routing algorithm.',
      'Response is returned to the client through the Load Balancer.',
    ],
    advantages: ['High availability & fault tolerance', 'Seamless horizontal scaling', 'SSL/TLS termination offloads backend CPU'],
    disadvantages: ['Can become a single point of failure if not deployed in active-passive/active-active pairs', 'Adds a slight network hop'],
    realWorldExamples: ['NGINX', 'HAProxy', 'AWS Application Load Balancer (ALB)', 'Cloudflare Load Balancing'],
    whenToUse: 'Whenever you run more than one instance of a service or need zero-downtime deployments.',
    interviewQuestions: [
      { q: 'L4 vs L7 Load Balancer?', a: 'L4 routes at TCP/UDP level using IP/port (faster, no payload inspection). L7 routes at HTTP/gRPC level using URLs, headers, and cookies.' },
    ],
  },
  'apache-kafka': {
    definition: 'Apache Kafka is a distributed, fault-tolerant event streaming platform capable of handling trillions of events per day.',
    whatItDoes: 'Persists immutable ordered event logs partitioned across broker nodes so multiple independent consumers can read streams at their own pace.',
    whyUsed: 'Decouples producers from consumers, buffers traffic spikes, and enables real-time stream processing and event replay.',
    howItWorks: [
      'Producers publish messages to a named Topic.',
      'Kafka hashes the message key to assign it to a specific Partition.',
      'Brokers append messages sequentially to disk and replicate to followers.',
      'Consumers in a Consumer Group pull messages and commit offsets.',
      'Multiple consumer groups can independently replay the same topic.',
    ],
    advantages: ['Extremely high throughput (millions of msgs/sec)', 'Durable disk persistence & replayability', 'Horizontal scalability via partitions'],
    disadvantages: ['Operational complexity (ZooKeeper/KRaft, partition rebalancing)', 'Not ideal for simple ad-hoc request/reply'],
    realWorldExamples: ['Uber real-time trip events', 'Netflix activity tracking', 'LinkedIn data pipelines', 'Financial transaction ledgers'],
    whenToUse: 'Use for high-throughput event streaming, CDC (Change Data Capture), log aggregation, or microservice event-driven decoupling.',
    interviewQuestions: [
      { q: 'How does Kafka guarantee ordering?', a: 'Kafka guarantees strict message ordering within a single partition, not across multiple partitions.' },
    ],
  },
  postgresql: {
    definition: 'PostgreSQL is an advanced, enterprise-class open-source relational database management system (RDBMS) supporting SQL and JSON.',
    whatItDoes: 'Stores structured relational data with full ACID compliance, complex joins, indexing (B-tree, GIN, GiST), and MVCC concurrency.',
    whyUsed: 'Ensures strong data integrity, complex querying, and transactional consistency for core business entities.',
    howItWorks: [
      'Client sends SQL query over TCP connection (often via connection pooler like PgBouncer).',
      'Query planner parses and optimizes execution plan using table statistics.',
      'MVCC (Multi-Version Concurrency Control) allows readers and writers without blocking.',
      'Changes are written to WAL (Write-Ahead Log) before acknowledging commit.',
    ],
    advantages: ['Full ACID transactions', 'Rich extensibility (PostGIS, pgvector, JSONB)', 'Strong consistency and mature ecosystem'],
    disadvantages: ['Vertical scaling limits compared to native distributed NoSQL', 'Write scaling requires sharding or partitioning'],
    realWorldExamples: ['Financial ledgers', 'User accounts & billing', 'SaaS multi-tenant backends', 'Geospatial & vector search'],
    whenToUse: 'Default choice for structured data, relational integrity, and transactional workloads.',
    interviewQuestions: [
      { q: 'What is MVCC in PostgreSQL?', a: 'Multi-Version Concurrency Control keeps multiple row versions so reads never block writes and writes never block reads.' },
    ],
  },
  'api-gateway': {
    definition: 'An API Gateway is a reverse proxy that serves as the single entry point for all client API requests into a microservices backend.',
    whatItDoes: 'Handles cross-cutting concerns: request routing, authentication, rate limiting, protocol translation, and response aggregation.',
    whyUsed: 'Keeps microservices focused on business logic while centralizing security, observability, and traffic governance.',
    howItWorks: [
      'Client sends an HTTP/REST/GraphQL request to the API Gateway.',
      'Gateway validates JWT/API key and checks rate-limit quotas.',
      'Gateway routes or fans out the request to downstream microservices.',
      'Responses are aggregated or transformed and returned to the client.',
    ],
    advantages: ['Centralized auth & rate limiting', 'Simplifies client SDKs', 'Supports canary routing and API versioning'],
    disadvantages: ['Potential single point of failure or latency bottleneck if overloaded', 'Requires careful configuration management'],
    realWorldExamples: ['Kong', 'AWS API Gateway', 'Envoy', 'Apigee'],
    whenToUse: 'Essential in microservices architectures with multiple client types (web, mobile, 3rd-party).',
    interviewQuestions: [
      { q: 'API Gateway vs Load Balancer?', a: 'A Load Balancer distributes traffic; an API Gateway adds L7 API management like auth, rate limiting, schema validation, and request transformation.' },
    ],
  },
  cdn: {
    definition: 'A Content Delivery Network (CDN) is a geographically distributed network of edge servers that cache and deliver content close to users.',
    whatItDoes: 'Serves static assets (images, JS, CSS, video segments) and cached API responses from edge PoPs (Points of Presence) near the user.',
    whyUsed: 'Reduces round-trip latency, offloads origin server bandwidth, and absorbs DDoS attacks at the edge.',
    howItWorks: [
      'User requests an asset; DNS routes them to the nearest CDN edge node.',
      'If cached (HIT), edge serves the file immediately.',
      'If not cached (MISS), edge fetches from origin, caches it per Cache-Control headers, and serves it.',
    ],
    advantages: ['Drastically lower global latency', 'Massive origin bandwidth savings', 'Built-in DDoS & WAF protection'],
    disadvantages: ['Cache invalidation/purging delays', 'Not suitable for highly personalized uncacheable writes'],
    realWorldExamples: ['Cloudflare', 'AWS CloudFront', 'Fastly', 'Akamai'],
    whenToUse: 'Always use for static web assets, media streaming, and globally distributed read-heavy content.',
    interviewQuestions: [
      { q: 'Pull CDN vs Push CDN?', a: 'Pull CDN fetches from origin on first request miss; Push CDN requires you to upload assets proactively to edge storage.' },
    ],
  },
  'rate-limiter': {
    definition: 'A Rate Limiter controls the rate of traffic sent by a client or service to protect APIs from abuse and overload.',
    whatItDoes: 'Tracks request counts per user, IP, or API key within a time window and rejects excess requests with HTTP 429 Too Many Requests.',
    whyUsed: 'Prevents resource starvation, mitigates DDoS/brute-force attacks, and enforces subscription tier quotas.',
    howItWorks: [
      'Incoming request reaches middleware or API Gateway.',
      'Rate limiter checks counter/tokens in a fast store like Redis.',
      'Algorithms (Token Bucket, Leaky Bucket, Sliding Window) determine if quota remains.',
      'Allowed requests proceed; exceeded requests receive HTTP 429 with Retry-After header.',
    ],
    advantages: ['Protects downstream services from cascading failures', 'Enforces fair usage and billing tiers'],
    disadvantages: ['Distributed state synchronization overhead', 'False positives if poorly keyed (e.g., shared NAT IPs)'],
    realWorldExamples: ['Stripe API rate limits', 'GitHub REST API quotas', 'Cloudflare rate limiting rules'],
    whenToUse: 'Every public-facing API, login endpoint, and expensive compute/AI endpoint.',
    interviewQuestions: [
      { q: 'Token Bucket vs Sliding Window Log?', a: 'Token Bucket allows controlled bursts and uses O(1) memory; Sliding Window Log is exact but stores timestamps per request.' },
    ],
  },
  kubernetes: {
    definition: 'Kubernetes (K8s) is an open-source container orchestration platform for automating deployment, scaling, and management of containerized workloads.',
    whatItDoes: 'Schedules containers (Pods) across worker nodes, maintains desired replica counts, handles service discovery, and performs rolling updates.',
    whyUsed: 'Abstracts underlying infrastructure, maximizes compute utilization, and provides self-healing and declarative deployments.',
    howItWorks: [
      'Operator applies declarative YAML manifests to the K8s API Server.',
      'Scheduler assigns Pods to worker nodes based on CPU/RAM constraints.',
      'Kubelet on each node runs containers via container runtime.',
      'Controllers continuously reconcile actual state with desired state.',
    ],
    advantages: ['Self-healing & auto-scaling (HPA/VPA)', 'Zero-downtime rolling deployments', 'Cloud-agnostic portability'],
    disadvantages: ['Steep learning curve & operational overhead', 'Overkill for very small single-service apps'],
    realWorldExamples: ['Google GKE', 'AWS EKS', 'Spotify backend platform', 'Airbnb microservices'],
    whenToUse: 'When running many microservices that need automated scaling, service discovery, and resilient deployments.',
    interviewQuestions: [
      { q: 'What is a Pod vs a Deployment?', a: 'A Pod is the smallest deployable unit (1+ containers); a Deployment manages ReplicaSets of Pods for declarative updates and rollbacks.' },
    ],
  },
  mongodb: {
    definition: 'MongoDB is a distributed, document-oriented NoSQL database that stores data in flexible JSON-like BSON documents.',
    whatItDoes: 'Allows schemaless or evolving data models with horizontal sharding, replica sets, and rich aggregation pipelines.',
    whyUsed: 'Accelerates development when schemas evolve rapidly and handles hierarchical/nested data naturally without complex joins.',
    howItWorks: [
      'Documents are stored in Collections as BSON.',
      'Replica sets provide automatic failover across primary and secondary nodes.',
      'Sharding distributes collections across shards using a shard key.',
    ],
    advantages: ['Flexible schema', 'Natural fit for JSON/nested objects', 'Built-in horizontal sharding'],
    disadvantages: ['Multi-document ACID transactions have higher overhead', 'No native server-side joins as efficient as RDBMS'],
    realWorldExamples: ['Product catalogs', 'Content management systems', 'IoT telemetry', 'User profiles'],
    whenToUse: 'When data is semi-structured, schema evolves frequently, or horizontal write scaling is needed.',
    interviewQuestions: [
      { q: 'How do you choose a good MongoDB shard key?', a: 'Choose a key with high cardinality, even write distribution (avoid monotonically increasing keys), and alignment with common query patterns.' },
    ],
  },
  'object-storage': {
    definition: 'Object Storage manages data as discrete objects with metadata and unique IDs in a flat namespace, rather than a file hierarchy.',
    whatItDoes: 'Stores massive amounts of unstructured data (images, videos, backups, logs) with 99.999999999% (11 nines) durability.',
    whyUsed: 'Virtually unlimited capacity, low cost per GB, and accessible over HTTP/REST APIs from anywhere.',
    howItWorks: [
      'Client uploads a file via HTTP PUT to a bucket.',
      'Storage engine splits, encrypts, and replicates data across multiple availability zones.',
      'Client receives a unique URL/key to retrieve or serve via CDN.',
    ],
    advantages: ['Infinite scalability', 'Extreme durability & lifecycle tiering', 'Direct HTTP access & pre-signed URLs'],
    disadvantages: ['Higher latency than local SSD/block storage', 'Not suitable for in-place random file edits or OS boot volumes'],
    realWorldExamples: ['Amazon S3', 'Google Cloud Storage', 'Azure Blob Storage', 'MinIO'],
    whenToUse: 'Storing media uploads, static backups, data lake raw files, and large artifacts.',
    interviewQuestions: [
      { q: 'How do pre-signed URLs improve upload scalability?', a: 'They let clients upload directly to S3/Object Storage without proxying large binary payloads through your API servers.' },
    ],
  },
};

function createLearning(
  name: string,
  category: ElementCategory,
  description: string,
  custom?: LearningContent
): LearningContent {
  if (custom) return custom;
  return {
    definition: `${name} is a core ${category.toLowerCase()} building block: ${description}`,
    whatItDoes: `${name} handles ${description.charAt(0).toLowerCase() + description.slice(1)} within a distributed system architecture.`,
    whyUsed: `Engineers include ${name} to improve reliability, separation of concerns, scalability, or observability in production architectures.`,
    howItWorks: [
      `Upstream components send requests, events, or data to ${name} over a defined protocol.`,
      `${name} processes, routes, stores, or validates the workload according to its configuration.`,
      `Results or acknowledgments are returned upstream or forwarded to downstream services.`,
    ],
    advantages: [
      `Clear architectural responsibility for ${name.toLowerCase()}`,
      'Improves modularity and team ownership',
      'Supports independent scaling and monitoring',
    ],
    disadvantages: [
      'Introduces an additional component to configure and monitor',
      'Requires clear failure handling (timeouts, retries, fallbacks)',
    ],
    realWorldExamples: [
      `Production ${category.split('&')[0].trim().toLowerCase()} pipelines`,
      'High-availability cloud-native web platforms',
      'Enterprise microservices systems',
    ],
    whenToUse: `Use ${name} when your architecture explicitly requires ${description.toLowerCase().replace(/\.$/, '')}.`,
    interviewQuestions: [
      {
        q: `How does ${name} fail in production and how do you mitigate it?`,
        a: `Mitigate failures using redundancy, health checks, circuit breakers, timeouts, and observability metrics/alerts.`,
      },
      {
        q: `How do you scale ${name} under 10x traffic?`,
        a: `Scale horizontally with stateless replicas or partitioning/sharding, backed by caching and backpressure where appropriate.`,
      },
    ],
  };
}

interface RawEl {
  id: string;
  name: string;
  category: ElementCategory;
  subcategory?: string;
  icon: string;
  nodeKind?: NodeKind;
  color?: string;
  border?: string;
  desc: string;
  w?: number;
  h?: number;
}

const RAW_ELEMENTS: RawEl[] = [
  // Category 1: Client & User Components
  { id: 'user', name: 'User', category: 'Client & User Components', icon: 'User', color: '#1E293B', border: '#6366F1', desc: 'End user interacting with the system.' },
  { id: 'admin', name: 'Admin', category: 'Client & User Components', icon: 'UserCog', color: '#1E293B', border: '#8B5CF6', desc: 'System administrator managing operations and configs.' },
  { id: 'mobile-client', name: 'Mobile Client', category: 'Client & User Components', icon: 'Smartphone', color: '#1E293B', border: '#06B6D4', desc: 'iOS or Android mobile device client.' },
  { id: 'web-browser', name: 'Web Browser', category: 'Client & User Components', icon: 'Globe', color: '#1E293B', border: '#3B82F6', desc: 'Browser running web frontend (SPA/SSR).' },
  { id: 'desktop-application', name: 'Desktop Application', category: 'Client & User Components', icon: 'Monitor', color: '#1E293B', border: '#6366F1', desc: 'Native or Electron desktop client app.' },
  { id: 'mobile-application', name: 'Mobile Application', category: 'Client & User Components', icon: 'Smartphone', color: '#1E293B', border: '#14B8A6', desc: 'Native/cross-platform mobile app binary.' },
  { id: 'api-consumer', name: 'API Consumer', category: 'Client & User Components', icon: 'Code2', color: '#1E293B', border: '#F59E0B', desc: 'External developer or service calling your APIs.' },
  { id: 'external-client', name: 'External Client', category: 'Client & User Components', icon: 'Users', color: '#1E293B', border: '#64748B', desc: 'Third-party partner or external consumer.' },

  // Category 2: Load Balancing & Traffic Management
  { id: 'load-balancer', name: 'Load Balancer', category: 'Load Balancing & Traffic Management', icon: 'Scale', color: '#172554', border: '#3B82F6', desc: 'Distributes incoming traffic across backend servers.' },
  { id: 'alb', name: 'Application Load Balancer', category: 'Load Balancing & Traffic Management', icon: 'Scale', color: '#172554', border: '#60A5FA', desc: 'L7 HTTP/HTTPS content-based traffic router.' },
  { id: 'nlb', name: 'Network Load Balancer', category: 'Load Balancing & Traffic Management', icon: 'Network', color: '#172554', border: '#38BDF8', desc: 'Ultra-fast L4 TCP/UDP load balancer.' },
  { id: 'reverse-proxy', name: 'Reverse Proxy', category: 'Load Balancing & Traffic Management', icon: 'ArrowLeftRight', color: '#1E1B4B', border: '#818CF8', desc: 'Sits in front of servers for routing, caching, and TLS.' },
  { id: 'forward-proxy', name: 'Forward Proxy', category: 'Load Balancing & Traffic Management', icon: 'Shield', color: '#1E1B4B', border: '#A78BFA', desc: 'Outbound proxy mediating client requests to internet.' },
  { id: 'api-gateway', name: 'API Gateway', category: 'Load Balancing & Traffic Management', icon: 'Webhook', color: '#1E1B4B', border: '#6366F1', desc: 'Single entry point for auth, routing, and rate limiting.' },
  { id: 'cdn', name: 'CDN', category: 'Load Balancing & Traffic Management', icon: 'Globe', color: '#083344', border: '#06B6D4', desc: 'Edge network caching static and media content globally.' },
  { id: 'dns', name: 'DNS', category: 'Load Balancing & Traffic Management', icon: 'Globe', color: '#0F172A', border: '#22D3EE', desc: 'Resolves domain names to IP addresses and geo-routes.' },
  { id: 'traffic-router', name: 'Traffic Router', category: 'Load Balancing & Traffic Management', icon: 'GitBranch', color: '#172554', border: '#3B82F6', desc: 'Routes traffic by geo, latency, or canary weights.' },
  { id: 'rate-limiter', name: 'Rate Limiter', category: 'Load Balancing & Traffic Management', icon: 'Gauge', color: '#451A03', border: '#F59E0B', desc: 'Throttles excessive requests to protect backend capacity.' },

  // Category 3: Backend & Application Services
  { id: 'web-server', name: 'Web Server', category: 'Backend & Application Services', icon: 'Server', color: '#1E293B', border: '#10B981', desc: 'Serves HTTP requests, static files, and reverse proxies.' },
  { id: 'application-server', name: 'Application Server', category: 'Backend & Application Services', icon: 'Cpu', color: '#1E293B', border: '#34D399', desc: 'Executes core server-side business logic.' },
  { id: 'backend-service', name: 'Backend Service', category: 'Backend & Application Services', icon: 'Box', color: '#1E293B', border: '#6366F1', desc: 'General-purpose backend API or domain service.' },
  { id: 'microservice', name: 'Microservice', category: 'Backend & Application Services', icon: 'Boxes', color: '#1E1B4B', border: '#818CF8', desc: 'Independently deployable bounded-context service.' },
  { id: 'monolith', name: 'Monolith', category: 'Backend & Application Services', icon: 'Server', color: '#1E293B', border: '#94A3B8', desc: 'Single unified codebase handling all application modules.' },
  { id: 'worker-service', name: 'Worker Service', category: 'Backend & Application Services', icon: 'Cog', color: '#1E293B', border: '#06B6D4', desc: 'Processes asynchronous jobs from queues.' },
  { id: 'background-worker', name: 'Background Worker', category: 'Backend & Application Services', icon: 'Cog', color: '#1E293B', border: '#22D3EE', desc: 'Runs long-running offline tasks without blocking requests.' },
  { id: 'scheduler', name: 'Scheduler', category: 'Backend & Application Services', icon: 'Clock', color: '#1E293B', border: '#F59E0B', desc: 'Triggers cron jobs and delayed/recurring tasks.' },
  { id: 'auth-service', name: 'Authentication Service', category: 'Backend & Application Services', icon: 'KeyRound', color: '#1E293B', border: '#EC4899', desc: 'Verifies user identity (OAuth2, JWT, SSO, MFA).' },
  { id: 'authz-service', name: 'Authorization Service', category: 'Backend & Application Services', icon: 'ShieldCheck', color: '#1E293B', border: '#F43F5E', desc: 'Enforces RBAC/ABAC permissions and access policies.' },
  { id: 'notification-service', name: 'Notification Service', category: 'Backend & Application Services', icon: 'Bell', color: '#1E293B', border: '#A855F7', desc: 'Dispatches push, email, and SMS notifications.' },
  { id: 'payment-service', name: 'Payment Service', category: 'Backend & Application Services', icon: 'CreditCard', color: '#1E293B', border: '#10B981', desc: 'Handles checkout, billing, and idempotent transactions.' },
  { id: 'search-service', name: 'Search Service', category: 'Backend & Application Services', icon: 'Search', color: '#1E293B', border: '#38BDF8', desc: 'Full-text and faceted search query service.' },
  { id: 'file-processing-service', name: 'File Processing Service', category: 'Backend & Application Services', icon: 'FileCode2', color: '#1E293B', border: '#FB923C', desc: 'Transcodes, resizes, or parses uploaded media/files.' },

  // Category 4: Databases & Storage - Relational
  { id: 'mysql', name: 'MySQL', category: 'Databases & Storage', subcategory: 'Relational Databases', icon: 'Database', color: '#0F172A', border: '#3B82F6', desc: 'Popular open-source relational SQL database.' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Databases & Storage', subcategory: 'Relational Databases', icon: 'Database', color: '#0F172A', border: '#60A5FA', desc: 'Advanced ACID-compliant RDBMS with JSONB and extensions.' },
  { id: 'sqlite', name: 'SQLite', category: 'Databases & Storage', subcategory: 'Relational Databases', icon: 'Database', color: '#0F172A', border: '#94A3B8', desc: 'Lightweight embedded serverless SQL database.' },
  { id: 'oracle-db', name: 'Oracle DB', category: 'Databases & Storage', subcategory: 'Relational Databases', icon: 'Database', color: '#0F172A', border: '#EF4444', desc: 'Enterprise multi-model relational database.' },
  { id: 'sql-server', name: 'SQL Server', category: 'Databases & Storage', subcategory: 'Relational Databases', icon: 'Database', color: '#0F172A', border: '#F97316', desc: 'Microsoft enterprise relational database system.' },

  // Category 4: NoSQL
  { id: 'mongodb', name: 'MongoDB', category: 'Databases & Storage', subcategory: 'NoSQL Databases', icon: 'Database', color: '#052E16', border: '#22C55E', desc: 'Flexible JSON/BSON document NoSQL database.' },
  { id: 'cassandra', name: 'Cassandra', category: 'Databases & Storage', subcategory: 'NoSQL Databases', icon: 'Database', color: '#083344', border: '#06B6D4', desc: 'Masterless wide-column store for massive write scale.' },
  { id: 'dynamodb', name: 'DynamoDB', category: 'Databases & Storage', subcategory: 'NoSQL Databases', icon: 'Database', color: '#172554', border: '#3B82F6', desc: 'Fully managed AWS key-value and document database.' },
  { id: 'couchdb', name: 'CouchDB', category: 'Databases & Storage', subcategory: 'NoSQL Databases', icon: 'Database', color: '#27272A', border: '#EF4444', desc: 'Document DB with multi-master sync and HTTP API.' },
  { id: 'firestore', name: 'Firebase Firestore', category: 'Databases & Storage', subcategory: 'NoSQL Databases', icon: 'Database', color: '#451A03', border: '#F59E0B', desc: 'Real-time syncing serverless document database.' },

  // Category 4: Caching
  { id: 'redis', name: 'Redis', category: 'Databases & Storage', subcategory: 'Caching', icon: 'Zap', color: '#450A0A', border: '#EF4444', desc: 'In-memory key-value store for ultra-fast caching.' },
  { id: 'memcached', name: 'Memcached', category: 'Databases & Storage', subcategory: 'Caching', icon: 'Zap', color: '#052E16', border: '#10B981', desc: 'Simple distributed in-memory object caching system.' },
  { id: 'app-cache', name: 'Application Cache', category: 'Databases & Storage', subcategory: 'Caching', icon: 'Layers', color: '#1E293B', border: '#F59E0B', desc: 'Local in-process memory cache (e.g., LRU).' },
  { id: 'distributed-cache', name: 'Distributed Cache', category: 'Databases & Storage', subcategory: 'Caching', icon: 'Boxes', color: '#450A0A', border: '#F87171', desc: 'Clustered shared cache spanning multiple nodes.' },

  // Category 4: Storage
  { id: 'object-storage', name: 'Object Storage', category: 'Databases & Storage', subcategory: 'Storage', icon: 'HardDrive', color: '#064E3B', border: '#10B981', desc: 'Scalable blob/object store like AWS S3 or GCS.' },
  { id: 'block-storage', name: 'Block Storage', category: 'Databases & Storage', subcategory: 'Storage', icon: 'HardDrive', color: '#1E293B', border: '#64748B', desc: 'High-IOPS raw storage volumes (EBS) attached to VMs.' },
  { id: 'file-storage', name: 'File Storage', category: 'Databases & Storage', subcategory: 'Storage', icon: 'FolderKanban', color: '#1E293B', border: '#38BDF8', desc: 'Shared network file system (NFS / EFS).' },
  { id: 'data-lake', name: 'Data Lake', category: 'Databases & Storage', subcategory: 'Storage', icon: 'Database', color: '#083344', border: '#06B6D4', desc: 'Centralized repository for raw structured & unstructured data.' },
  { id: 'data-warehouse', name: 'Data Warehouse', category: 'Databases & Storage', subcategory: 'Storage', icon: 'Database', color: '#1E1B4B', border: '#818CF8', desc: 'Columnar OLAP store for BI and analytics queries.' },

  // Category 4: Database Architecture
  { id: 'primary-db', name: 'Primary Database', category: 'Databases & Storage', subcategory: 'Database Architecture', icon: 'Database', color: '#0F172A', border: '#6366F1', desc: 'Master node handling authoritative write operations.' },
  { id: 'read-replica', name: 'Read Replica', category: 'Databases & Storage', subcategory: 'Database Architecture', icon: 'Database', color: '#0F172A', border: '#06B6D4', desc: 'Read-only copy scaling read throughput asynchronously.' },
  { id: 'db-sharding', name: 'Database Sharding', category: 'Databases & Storage', subcategory: 'Database Architecture', icon: 'Split', color: '#0F172A', border: '#A855F7', desc: 'Horizontal partitioning of data across independent DB nodes.' },
  { id: 'db-cluster', name: 'Database Cluster', category: 'Databases & Storage', subcategory: 'Database Architecture', icon: 'Boxes', color: '#0F172A', border: '#3B82F6', desc: 'Multi-node database group for HA and failover.' },
  { id: 'db-partitioning', name: 'Database Partitioning', category: 'Databases & Storage', subcategory: 'Database Architecture', icon: 'Layers', color: '#0F172A', border: '#14B8A6', desc: 'Splitting large tables into smaller logical partitions.' },
  { id: 'db-replication', name: 'Database Replication', category: 'Databases & Storage', subcategory: 'Database Architecture', icon: 'GitBranch', color: '#0F172A', border: '#22C55E', desc: 'Continuous sync of changes from primary to replicas.' },

  // Category 5: Messaging & Event-Driven Architecture
  { id: 'message-queue', name: 'Message Queue', category: 'Messaging & Event-Driven Architecture', icon: 'MessageSquare', color: '#2E1065', border: '#A855F7', desc: 'FIFO/async queue decoupling producers and consumers.' },
  { id: 'apache-kafka', name: 'Apache Kafka', category: 'Messaging & Event-Driven Architecture', icon: 'Radio', color: '#1E1B4B', border: '#818CF8', desc: 'Distributed high-throughput event streaming log.' },
  { id: 'rabbitmq', name: 'RabbitMQ', category: 'Messaging & Event-Driven Architecture', icon: 'Mail', color: '#431407', border: '#F97316', desc: 'AMQP message broker with flexible exchange routing.' },
  { id: 'amazon-sqs', name: 'Amazon SQS', category: 'Messaging & Event-Driven Architecture', icon: 'MessageSquare', color: '#451A03', border: '#F59E0B', desc: 'Fully managed AWS distributed message queue.' },
  { id: 'pub-sub', name: 'Pub/Sub', category: 'Messaging & Event-Driven Architecture', icon: 'Radio', color: '#2E1065', border: '#C084FC', desc: 'Publish-subscribe topic fan-out messaging.' },
  { id: 'event-bus', name: 'Event Bus', category: 'Messaging & Event-Driven Architecture', icon: 'Cable', color: '#1E1B4B', border: '#6366F1', desc: 'Central router for domain events across microservices.' },
  { id: 'event-producer', name: 'Event Producer', category: 'Messaging & Event-Driven Architecture', icon: 'Zap', color: '#1E293B', border: '#38BDF8', desc: 'Emits domain events when state changes occur.' },
  { id: 'event-consumer', name: 'Event Consumer', category: 'Messaging & Event-Driven Architecture', icon: 'Cpu', color: '#1E293B', border: '#10B981', desc: 'Subscribes to and processes asynchronous events.' },
  { id: 'dlq', name: 'Dead Letter Queue', category: 'Messaging & Event-Driven Architecture', icon: 'AlertTriangle', color: '#450A0A', border: '#EF4444', desc: 'Captures failed messages after max retry attempts.' },
  { id: 'stream-processor', name: 'Stream Processor', category: 'Messaging & Event-Driven Architecture', icon: 'Activity', color: '#083344', border: '#06B6D4', desc: 'Processes continuous event streams in real time.' },

  // Category 6: Networking & Communication
  { id: 'internet', name: 'Internet', category: 'Networking & Communication', icon: 'Globe', color: '#0F172A', border: '#38BDF8', desc: 'Public internet network boundary.' },
  { id: 'firewall', name: 'Firewall', category: 'Networking & Communication', icon: 'Flame', color: '#450A0A', border: '#EF4444', desc: 'Filters inbound/outbound network traffic by rules.' },
  { id: 'vpc', name: 'VPC', category: 'Networking & Communication', icon: 'SquareDashed', nodeKind: 'groupNode', color: 'rgba(59, 130, 246, 0.06)', border: '#3B82F6', w: 420, h: 280, desc: 'Virtual Private Cloud isolated network.' },
  { id: 'subnet', name: 'Subnet', category: 'Networking & Communication', icon: 'SquareDashed', nodeKind: 'groupNode', color: 'rgba(6, 182, 212, 0.06)', border: '#06B6D4', w: 320, h: 220, desc: 'Logical IP range subdivision inside a VPC.' },
  { id: 'vpn', name: 'VPN', category: 'Networking & Communication', icon: 'Lock', color: '#1E293B', border: '#10B981', desc: 'Encrypted tunnel connecting private networks.' },
  { id: 'nat-gateway', name: 'NAT Gateway', category: 'Networking & Communication', icon: 'Router', color: '#1E293B', border: '#818CF8', desc: 'Allows private subnet instances outbound internet access.' },
  { id: 'router', name: 'Router', category: 'Networking & Communication', icon: 'Router', color: '#1E293B', border: '#60A5FA', desc: 'Forwards data packets between networks.' },
  { id: 'switch', name: 'Switch', category: 'Networking & Communication', icon: 'Network', color: '#1E293B', border: '#94A3B8', desc: 'Connects devices within a local network segment.' },
  { id: 'websocket', name: 'WebSocket', category: 'Networking & Communication', icon: 'Cable', color: '#083344', border: '#22D3EE', desc: 'Full-duplex persistent TCP connection for real-time apps.' },
  { id: 'http-https', name: 'HTTP/HTTPS', category: 'Networking & Communication', icon: 'Globe', color: '#1E293B', border: '#3B82F6', desc: 'Standard request/response web communication protocol.' },
  { id: 'grpc', name: 'gRPC', category: 'Networking & Communication', icon: 'Zap', color: '#083344', border: '#06B6D4', desc: 'High-performance HTTP/2 Protobuf RPC framework.' },
  { id: 'tcp-ip', name: 'TCP/IP', category: 'Networking & Communication', icon: 'Cable', color: '#1E293B', border: '#64748B', desc: 'Reliable transport and internet layer protocols.' },
  { id: 'ssh', name: 'SSH', category: 'Networking & Communication', icon: 'Terminal', color: '#1E293B', border: '#22C55E', desc: 'Encrypted remote shell access protocol.' },
  { id: 'network-boundary', name: 'Network Boundary', category: 'Networking & Communication', icon: 'SquareDashed', nodeKind: 'groupNode', color: 'rgba(148, 163, 184, 0.06)', border: '#64748B', w: 380, h: 240, desc: 'Trust or security zone boundary.' },

  // Category 7: Cloud Infrastructure
  { id: 'aws-cloud', name: 'AWS Cloud', category: 'Cloud Infrastructure', icon: 'Cloud', nodeKind: 'groupNode', color: 'rgba(245, 158, 11, 0.05)', border: '#F59E0B', w: 460, h: 300, desc: 'Amazon Web Services cloud environment.' },
  { id: 'azure-cloud', name: 'Azure Cloud', category: 'Cloud Infrastructure', icon: 'Cloud', nodeKind: 'groupNode', color: 'rgba(59, 130, 246, 0.05)', border: '#3B82F6', w: 460, h: 300, desc: 'Microsoft Azure cloud environment.' },
  { id: 'google-cloud', name: 'Google Cloud', category: 'Cloud Infrastructure', icon: 'Cloud', nodeKind: 'groupNode', color: 'rgba(16, 185, 129, 0.05)', border: '#10B981', w: 460, h: 300, desc: 'Google Cloud Platform (GCP) environment.' },
  { id: 'cloud-region', name: 'Cloud Region', category: 'Cloud Infrastructure', icon: 'Globe', nodeKind: 'groupNode', color: 'rgba(99, 102, 241, 0.05)', border: '#6366F1', w: 420, h: 280, desc: 'Geographic cloud region hosting multiple AZs.' },
  { id: 'availability-zone', name: 'Availability Zone', category: 'Cloud Infrastructure', icon: 'Layers', nodeKind: 'groupNode', color: 'rgba(6, 182, 212, 0.05)', border: '#06B6D4', w: 320, h: 220, desc: 'Isolated data center location within a cloud region.' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'Cloud Infrastructure', icon: 'Boxes', color: '#172554', border: '#3B82F6', desc: 'Container orchestration platform for automated scaling.' },
  { id: 'docker-container', name: 'Docker Container', category: 'Cloud Infrastructure', icon: 'Container', color: '#082F49', border: '#0EA5E9', desc: 'Lightweight isolated application runtime package.' },
  { id: 'docker-registry', name: 'Docker Registry', category: 'Cloud Infrastructure', icon: 'Package', color: '#1E293B', border: '#38BDF8', desc: 'Stores and distributes container images.' },
  { id: 'k8s-cluster', name: 'Kubernetes Cluster', category: 'Cloud Infrastructure', icon: 'Boxes', nodeKind: 'groupNode', color: 'rgba(59, 130, 246, 0.06)', border: '#3B82F6', w: 380, h: 250, desc: 'Control plane and worker nodes running K8s pods.' },
  { id: 'k8s-pod', name: 'Kubernetes Pod', category: 'Cloud Infrastructure', icon: 'Box', color: '#172554', border: '#60A5FA', desc: 'Smallest deployable K8s compute unit.' },
  { id: 'virtual-machine', name: 'Virtual Machine', category: 'Cloud Infrastructure', icon: 'Server', color: '#1E293B', border: '#94A3B8', desc: 'Virtualized OS compute instance (EC2 / GCE).' },
  { id: 'serverless-function', name: 'Serverless Function', category: 'Cloud Infrastructure', icon: 'Zap', color: '#451A03', border: '#F59E0B', desc: 'Event-driven ephemeral compute function.' },
  { id: 'lambda', name: 'Lambda', category: 'Cloud Infrastructure', icon: 'Zap', color: '#431407', border: '#FB923C', desc: 'AWS Lambda serverless compute execution.' },
  { id: 'asg', name: 'Auto Scaling Group', category: 'Cloud Infrastructure', icon: 'TrendingUp' in {} ? 'Activity' : 'Activity', color: '#1E293B', border: '#10B981', desc: 'Automatically adjusts compute capacity to demand.' },
  { id: 'container-orchestrator', name: 'Container Orchestrator', category: 'Cloud Infrastructure', icon: 'Workflow', color: '#1E1B4B', border: '#818CF8', desc: 'Manages container scheduling, health, and networking.' },

  // Category 8: Monitoring & Security
  { id: 'monitoring', name: 'Monitoring', category: 'Monitoring & Security', icon: 'Activity', color: '#052E16', border: '#10B981', desc: 'Observes system health, SLIs, and uptime.' },
  { id: 'logging', name: 'Logging', category: 'Monitoring & Security', icon: 'FileText', color: '#1E293B', border: '#94A3B8', desc: 'Centralized structured log collection and search.' },
  { id: 'metrics', name: 'Metrics', category: 'Monitoring & Security', icon: 'Gauge', color: '#1E293B', border: '#06B6D4', desc: 'Time-series numeric telemetry (CPU, latency, QPS).' },
  { id: 'distributed-tracing', name: 'Distributed Tracing', category: 'Monitoring & Security', icon: 'GitBranch', color: '#1E1B4B', border: '#A855F7', desc: 'Tracks end-to-end request spans across microservices.' },
  { id: 'prometheus', name: 'Prometheus', category: 'Monitoring & Security', icon: 'Flame', color: '#431407', border: '#F97316', desc: 'Pull-based time-series metrics monitoring system.' },
  { id: 'grafana', name: 'Grafana', category: 'Monitoring & Security', icon: 'Activity', color: '#451A03', border: '#F59E0B', desc: 'Observability dashboards for metrics, logs, and traces.' },
  { id: 'elk-stack', name: 'ELK Stack', category: 'Monitoring & Security', icon: 'Search', color: '#083344', border: '#22D3EE', desc: 'Elasticsearch, Logstash, and Kibana logging suite.' },
  { id: 'alert-manager', name: 'Alert Manager', category: 'Monitoring & Security', icon: 'Bell', color: '#450A0A', border: '#EF4444', desc: 'Routes threshold alerts to PagerDuty, Slack, or email.' },
  { id: 'secrets-manager', name: 'Secrets Manager', category: 'Monitoring & Security', icon: 'KeyRound', color: '#1E293B', border: '#EC4899', desc: 'Securely stores and rotates API keys and DB credentials.' },
  { id: 'iam', name: 'IAM', category: 'Monitoring & Security', icon: 'ShieldCheck', color: '#1E293B', border: '#6366F1', desc: 'Identity & Access Management roles and policies.' },
  { id: 'ssl-tls', name: 'SSL/TLS', category: 'Monitoring & Security', icon: 'Lock', color: '#052E16', border: '#22C55E', desc: 'Encrypts data in transit with certificates.' },
  { id: 'encryption', name: 'Encryption', category: 'Monitoring & Security', icon: 'Lock', color: '#1E293B', border: '#10B981', desc: 'Protects data at rest and in transit using KMS keys.' },
  { id: 'authentication', name: 'Authentication', category: 'Monitoring & Security', icon: 'KeyRound', color: '#1E293B', border: '#F43F5E', desc: 'Verifies user/service identity before granting access.' },
  { id: 'waf', name: 'WAF', category: 'Monitoring & Security', icon: 'ShieldAlert', color: '#450A0A', border: '#F87171', desc: 'Web Application Firewall blocking SQLi, XSS, and bots.' },
  { id: 'security-group', name: 'Security Group', category: 'Monitoring & Security', icon: 'Shield', color: '#1E293B', border: '#F59E0B', desc: 'Stateful virtual firewall controlling instance ports.' },

  // Category 9: Data Processing & Analytics
  { id: 'etl-pipeline', name: 'ETL Pipeline', category: 'Data Processing & Analytics', icon: 'Workflow', color: '#1E1B4B', border: '#6366F1', desc: 'Extract, Transform, Load data movement workflow.' },
  { id: 'batch-processing', name: 'Batch Processing', category: 'Data Processing & Analytics', icon: 'Layers', color: '#1E293B', border: '#94A3B8', desc: 'Processes large bounded datasets on a schedule.' },
  { id: 'stream-processing', name: 'Stream Processing', category: 'Data Processing & Analytics', icon: 'Activity', color: '#083344', border: '#06B6D4', desc: 'Continuously computes over unbounded event streams.' },
  { id: 'apache-spark', name: 'Apache Spark', category: 'Data Processing & Analytics', icon: 'Zap', color: '#431407', border: '#F97316', desc: 'Distributed in-memory big data analytics engine.' },
  { id: 'hadoop', name: 'Hadoop', category: 'Data Processing & Analytics', icon: 'Database', color: '#451A03', border: '#F59E0B', desc: 'Distributed HDFS storage and MapReduce processing.' },
  { id: 'data-pipeline', name: 'Data Pipeline', category: 'Data Processing & Analytics', icon: 'Cable', color: '#1E293B', border: '#38BDF8', desc: 'Automated pipeline moving data from source to sink.' },
  { id: 'analytics-engine', name: 'Analytics Engine', category: 'Data Processing & Analytics', icon: 'Filter', color: '#1E1B4B', border: '#818CF8', desc: 'Executes OLAP aggregations and reporting queries.' },
  { id: 'ml-service', name: 'Machine Learning Service', category: 'Data Processing & Analytics', icon: 'BrainCircuit', color: '#2E1065', border: '#A855F7', desc: 'Serves ML model inference, ranking, and recommendations.' },
  { id: 'search-index', name: 'Search Index', category: 'Data Processing & Analytics', icon: 'Search', color: '#083344', border: '#22D3EE', desc: 'Inverted index enabling fast full-text lookups.' },
  { id: 'elasticsearch', name: 'Elasticsearch', category: 'Data Processing & Security' as ElementCategory, icon: 'Search', color: '#083344', border: '#06B6D4', desc: 'Distributed RESTful search and analytics engine.' },
  { id: 'opensearch', name: 'OpenSearch', category: 'Data Processing & Analytics', icon: 'Search', color: '#172554', border: '#3B82F6', desc: 'Open-source distributed search and log analytics suite.' },

  // Category 10: System Architecture Blocks
  { id: 'system-boundary', name: 'System Boundary', category: 'System Architecture Blocks', icon: 'SquareDashed', nodeKind: 'groupNode', color: 'rgba(99, 102, 241, 0.06)', border: '#6366F1', w: 460, h: 300, desc: 'Logical boundary enclosing the entire system.' },
  { id: 'service-boundary', name: 'Service Boundary', category: 'System Architecture Blocks', icon: 'SquareDashed', nodeKind: 'groupNode', color: 'rgba(6, 182, 212, 0.06)', border: '#06B6D4', w: 340, h: 220, desc: 'Boundary grouping a microservice and its datastore.' },
  { id: 'external-system', name: 'External System', category: 'System Architecture Blocks', icon: 'Globe', color: '#1E293B', border: '#64748B', desc: 'Third-party platform outside your organization.' },
  { id: 'third-party-api', name: 'Third-Party API', category: 'System Architecture Blocks', icon: 'Webhook', color: '#1E293B', border: '#F59E0B', desc: 'External SaaS API (Stripe, Twilio, SendGrid, Maps).' },
  { id: 'data-center', name: 'Data Center', category: 'System Architecture Blocks', icon: 'Server', nodeKind: 'groupNode', color: 'rgba(148, 163, 184, 0.06)', border: '#94A3B8', w: 440, h: 280, desc: 'Physical on-premise or colocation data center.' },
  { id: 'region-boundary', name: 'Region Boundary', category: 'System Architecture Blocks', icon: 'SquareDashed', nodeKind: 'groupNode', color: 'rgba(168, 85, 247, 0.06)', border: '#A855F7', w: 440, h: 280, desc: 'Multi-AZ regional deployment boundary.' },
  { id: 'az-boundary', name: 'Availability Zone Boundary', category: 'System Architecture Blocks', icon: 'SquareDashed', nodeKind: 'groupNode', color: 'rgba(16, 185, 129, 0.06)', border: '#10B981', w: 320, h: 220, desc: 'Availability zone fault-isolation boundary.' },
  { id: 'custom-group', name: 'Custom Group', category: 'System Architecture Blocks', icon: 'LayoutGrid', nodeKind: 'groupNode', color: 'rgba(99, 102, 241, 0.05)', border: '#818CF8', w: 340, h: 220, desc: 'Custom visual container for grouping nodes.' },
  { id: 'annotation', name: 'Annotation', category: 'System Architecture Blocks', icon: 'StickyNote', nodeKind: 'annotationNode', color: '#422006', border: '#F59E0B', w: 220, h: 110, desc: 'Sticky note for architectural decisions and explanations.' },
  { id: 'text-label', name: 'Text Label', category: 'System Architecture Blocks', icon: 'Type', nodeKind: 'textNode', color: 'transparent', border: 'transparent', w: 180, h: 44, desc: 'Free-form text label on the canvas.' },
  { id: 'divider', name: 'Divider', category: 'System Architecture Blocks', icon: 'Minus', nodeKind: 'dividerNode', color: 'transparent', border: '#475569', w: 260, h: 24, desc: 'Visual separator line between architecture tiers.' },
];

// Fix category typo on elasticsearch
export const SYSTEM_ELEMENTS: SystemElementDef[] = RAW_ELEMENTS.map((el) => {
  const category: ElementCategory =
    el.id === 'elasticsearch' ? 'Data Processing & Analytics' : el.category;
  return {
    id: el.id,
    name: el.name,
    category,
    subcategory: el.subcategory,
    icon: el.icon,
    nodeKind: el.nodeKind ?? 'systemNode',
    defaultColor: el.color ?? '#1E293B',
    defaultBorderColor: el.border ?? '#6366F1',
    description: el.desc,
    defaultWidth: el.w,
    defaultHeight: el.h,
    learning: createLearning(el.name, category, el.desc, DETAILED_LEARNING[el.id]),
  };
});

export const ELEMENT_MAP: Record<string, SystemElementDef> = Object.fromEntries(
  SYSTEM_ELEMENTS.map((el) => [el.id, el])
);

export function getElementDef(elementId: string): SystemElementDef | undefined {
  return ELEMENT_MAP[elementId];
}
