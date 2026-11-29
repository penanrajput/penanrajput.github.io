import json

data = {
  "title": "Technical Skills & Architecture Matrix",
  "subtitle": "Interactive Cascading Explorer: Click or hover any domain, requirement, or technology to inspect real engineering execution, internal mechanics, and production impact",
  "domains": [
    {
      "id": "sk-db",
      "title": "1. Databases & Storage Selection",
      "icon": "💾",
      "badge": "Data Tier",
      "categories": [
        {
          "id": "sk-db-acid",
          "title": "Transactions & ACID Compliance",
          "icon": "🐘",
          "badge": "Relational",
          "techs": [
            { "id": "sk-tech-postgres", "title": "PostgreSQL", "icon": "🐘", "badge": "RDBMS" }
          ]
        },
        {
          "id": "sk-db-doc",
          "title": "Flexible Data & Polymorphic Schemas",
          "icon": "🍃",
          "badge": "Document NoSQL",
          "techs": [
            { "id": "sk-tech-mongodb", "title": "MongoDB", "icon": "🍃", "badge": "Document" }
          ]
        },
        {
          "id": "sk-db-speed",
          "title": "Sub-Millisecond In-Memory Speed",
          "icon": "⚡",
          "badge": "In-Memory",
          "techs": [
            { "id": "sk-tech-redis", "title": "Redis", "icon": "⚡", "badge": "Cache" }
          ]
        },
        {
          "id": "sk-db-writes",
          "title": "Heavy Distributed Writes",
          "icon": "🌪️",
          "badge": "Masterless",
          "techs": [
            { "id": "sk-tech-cassandra", "title": "Apache Cassandra", "icon": "🌪️", "badge": "Wide-Column" }
          ]
        },
        {
          "id": "sk-db-search",
          "title": "Search & Inverted Indexing",
          "icon": "🔍",
          "badge": "Full-Text",
          "techs": [
            { "id": "sk-tech-elastic", "title": "Elasticsearch", "icon": "🔍", "badge": "Search" }
          ]
        },
        {
          "id": "sk-db-graph",
          "title": "Graphs, Nodes & Relationships",
          "icon": "🕸️",
          "badge": "Graph Engine",
          "techs": [
            { "id": "sk-tech-neo4j", "title": "Neo4j", "icon": "🕸️", "badge": "Graph" }
          ]
        },
        {
          "id": "sk-db-olap",
          "title": "Real-Time Telemetry & Heavy OLAP",
          "icon": "📊",
          "badge": "Columnar",
          "techs": [
            { "id": "sk-tech-clickhouse", "title": "ClickHouse", "icon": "📊", "badge": "OLAP" }
          ]
        }
      ]
    },
    {
      "id": "sk-java",
      "title": "2. Core Java & JVM Internals",
      "icon": "☕",
      "badge": "Language Core",
      "categories": [
        {
          "id": "sk-java-concurrency",
          "title": "High-Concurrency Multithreading",
          "icon": "⚙️",
          "badge": "Concurrency",
          "techs": [
            { "id": "sk-tech-completable", "title": "CompletableFuture & Executors", "icon": "⚡", "badge": "Async" },
            { "id": "sk-tech-locks", "title": "Concurrent Collections & Locks", "icon": "🔒", "badge": "Thread-Safe" }
          ]
        },
        {
          "id": "sk-java-jvm",
          "title": "JVM Memory Model & Garbage Collection",
          "icon": "🧠",
          "badge": "Runtime",
          "techs": [
            { "id": "sk-tech-gc", "title": "G1GC & JVM Tuning", "icon": "🧹", "badge": "Low-Latency" },
            { "id": "sk-tech-profiling", "title": "Heap Dumps & Thread Profiling", "icon": "🔬", "badge": "Diagnostics" }
          ]
        },
        {
          "id": "sk-java-modern",
          "title": "Modern Java 8 / 11 / 17 Idioms",
          "icon": "✨",
          "badge": "Modern Java",
          "techs": [
            { "id": "sk-tech-streams", "title": "Streams, Lambdas & Optional", "icon": "🌊", "badge": "Functional" },
            { "id": "sk-tech-dsa", "title": "Data Structures & Algorithms (469+)", "icon": "🧩", "badge": "LeetCode" }
          ]
        }
      ]
    },
    {
      "id": "sk-backend",
      "title": "3. Backend Frameworks & Architecture",
      "icon": "🏛️",
      "badge": "Microservices",
      "categories": [
        {
          "id": "sk-bk-spring",
          "title": "Spring Boot Microservices & Ecosystem",
          "icon": "🍃",
          "badge": "Framework",
          "techs": [
            { "id": "sk-tech-springrest", "title": "Spring Boot 3 REST APIs", "icon": "🌐", "badge": "API" },
            { "id": "sk-tech-jpa", "title": "Spring Data JPA & Hibernate", "icon": "🗄️", "badge": "ORM" },
            { "id": "sk-tech-security", "title": "Spring Security & JWT / OAuth2", "icon": "🛡️", "badge": "Auth" }
          ]
        },
        {
          "id": "sk-bk-arch",
          "title": "Distributed Architecture & Patterns",
          "icon": "📐",
          "badge": "System Design",
          "techs": [
            { "id": "sk-tech-saga", "title": "Orchestration Saga Pattern", "icon": "🔀", "badge": "Distributed TX" },
            { "id": "sk-tech-gof", "title": "Factory, Adapter, Strategy & Singleton", "icon": "🧩", "badge": "GoF Patterns" }
          ]
        }
      ]
    },
    {
      "id": "sk-messaging",
      "title": "4. Distributed Messaging & Streams",
      "icon": "📨",
      "badge": "Event-Driven",
      "categories": [
        {
          "id": "sk-msg-kafka",
          "title": "Apache Kafka Event Streaming",
          "icon": "🌊",
          "badge": "Streaming",
          "techs": [
            { "id": "sk-tech-kafkagroups", "title": "Consumer Groups & Partitions", "icon": "👥", "badge": "Scale" },
            { "id": "sk-tech-alertingapp", "title": "Centralized Alerting Engine (Kafka)", "icon": "🚨", "badge": "Alerting" }
          ]
        },
        {
          "id": "sk-msg-resilience",
          "title": "Message Resilience & Error Handling",
          "icon": "🛡️",
          "badge": "Reliability",
          "techs": [
            { "id": "sk-tech-dlq", "title": "Dead-Letter Queues & Retries", "icon": "🔁", "badge": "Fault Tolerance" },
            { "id": "sk-tech-idempotence", "title": "Idempotent Consumer Processing", "icon": "🎯", "badge": "Deduplication" }
          ]
        }
      ]
    },
    {
      "id": "sk-cloud",
      "title": "5. Cloud, Containers & CI/CD",
      "icon": "☁️",
      "badge": "DevOps & Infra",
      "categories": [
        {
          "id": "sk-cld-containers",
          "title": "Docker & Container Optimization",
          "icon": "🐳",
          "badge": "Packaging",
          "techs": [
            { "id": "sk-tech-docker", "title": "Multi-Stage Non-Root Docker", "icon": "📦", "badge": "Security" },
            { "id": "sk-tech-harbor", "title": "Harbor Enterprise Registry", "icon": "🚢", "badge": "Registry" }
          ]
        },
        {
          "id": "sk-cld-k8s",
          "title": "Kubernetes Orchestration & Helm",
          "icon": "☸️",
          "badge": "Platform",
          "techs": [
            { "id": "sk-tech-k8sdeploy", "title": "K8s Pods, Services & Probes", "icon": "🎯", "badge": "Runtime" },
            { "id": "sk-tech-hpa", "title": "HPA & Rolling Deployments", "icon": "📈", "badge": "Autoscale" }
          ]
        },
        {
          "id": "sk-cld-cicd",
          "title": "Continuous Integration & Release",
          "icon": "🔄",
          "badge": "Automation",
          "techs": [
            { "id": "sk-tech-jenkins", "title": "Jenkins Pipelines as Code", "icon": "👨‍🔧", "badge": "CI/CD" },
            { "id": "sk-tech-git", "title": "Git, Branching & GitOps", "icon": "🐙", "badge": "VCS" }
          ]
        }
      ]
    },
    {
      "id": "sk-quality",
      "title": "6. Testing & Observability",
      "icon": "🛡️",
      "badge": "Quality & Ops",
      "categories": [
        {
          "id": "sk-qa-testing",
          "title": "Automated Testing Frameworks",
          "icon": "🧪",
          "badge": "Verification",
          "techs": [
            { "id": "sk-tech-junit", "title": "JUnit 5 & Mockito Mocks", "icon": "🎯", "badge": "Unit Test" },
            { "id": "sk-tech-testcontainers", "title": "Testcontainers & WireMock", "icon": "🗃️", "badge": "Integration" }
          ]
        },
        {
          "id": "sk-qa-obs",
          "title": "Production Tracing & Observability",
          "icon": "📊",
          "badge": "Telemetry",
          "techs": [
            { "id": "sk-tech-grafana", "title": "Grafana Metrics & PromQL", "icon": "📈", "badge": "Dashboards" },
            { "id": "sk-tech-elk", "title": "ELK Stack Distributed Tracing", "icon": "🔎", "badge": "Logging" },
            { "id": "sk-tech-sonar", "title": "SonarQube Quality Gates", "icon": "🛡️", "badge": "Governance" }
          ]
        }
      ]
    }
  ],
  "nodeDetails": {
    "sk-db": {
      "title": "Databases & Storage Selection",
      "icon": "💾",
      "level": "Level 1: Storage Tier",
      "done": "Evaluated and integrated relational, document, cache, and search storage systems based on exact access patterns rather than one-size-fits-all.",
      "knowledge": "Mastered polyglot persistence: ACID guarantees vs BASE consistency, indexing internals, B-Trees vs LSM-Trees, and memory caching strategies.",
      "impact": "Eliminated performance bottlenecks by routing high-speed reads to Redis, analytical aggregates to ClickHouse, and ACID workloads to PostgreSQL."
    },
    "sk-db-acid": {
      "title": "Transactions & ACID Compliance",
      "icon": "🐘",
      "level": "Level 2: Architecture Requirement",
      "done": "Designed transactional schemas with strict foreign keys, composite indexes, and row-level locking for mission-critical financial and telecom records.",
      "knowledge": "Deep understanding of transaction isolation levels (Read Committed, Repeatable Read, Serializable) and preventing dirty/phantom reads.",
      "impact": "Guaranteed 100% financial consistency and zero balance discrepancy during high-concurrency order placement."
    },
    "sk-tech-postgres": {
      "title": "PostgreSQL Database Engine",
      "icon": "🐘",
      "level": "Level 3: Database Technology",
      "done": "Modeled relational schemas, optimized slow EXPLAIN ANALYZE execution plans, and configured HikariCP connection pooling in Spring Boot.",
      "knowledge": "Postgres MVCC, WAL logs, partial indexing, connection pool tuning, and vacuuming strategies.",
      "impact": "Cut slow queries from 1.8s to 24ms and prevented connection exhaustion under heavy telecom traffic."
    },
    "sk-db-doc": {
      "title": "Flexible Data & Polymorphic Schemas",
      "icon": "🍃",
      "level": "Level 2: Architecture Requirement",
      "done": "Implemented document-based storage for semi-structured customer network event schemas where attributes vary wildly between partners.",
      "knowledge": "Document schema validation, embedded documents vs references, polymorphic patterns, and compound index sizing.",
      "impact": "Saved months of database migration overhead by supporting evolving client schemas without running blocking ALTER TABLE migrations."
    },
    "sk-tech-mongodb": {
      "title": "MongoDB NoSQL Document Store",
      "icon": "🍃",
      "level": "Level 3: Database Technology",
      "done": "Built Spring Data Mongo repositories with custom aggregation pipelines, replica set read preferences, and TTL eviction indexes.",
      "knowledge": "WiredTiger storage engine, document indexing, replica set elections, and balancing write concerns (w: majority).",
      "impact": "Handled 5M+ polymorphic telemetry records daily with smooth linear horizontal scalability."
    },
    "sk-db-speed": {
      "title": "Sub-Millisecond In-Memory Speed",
      "icon": "⚡",
      "level": "Level 2: Architecture Requirement",
      "done": "Architected a distributed caching layer fronting relational databases for high-frequency token checks and session state.",
      "knowledge": "Cache-Aside pattern, Write-Through caching, TTL expiration policies, cache stampede prevention, and Redis Sentinel failover.",
      "impact": "Dropped API response latency from 120ms to 4ms and shielded backend databases from 85% of repeated read traffic."
    },
    "sk-tech-redis": {
      "title": "Redis In-Memory Data Store",
      "icon": "⚡",
      "level": "Level 3: Database Technology",
      "done": "Implemented Redis key-value strings, sorted sets for leaderboards, hashes for user sessions, and distributed locks via Redisson.",
      "knowledge": "Single-threaded event loop, RESP protocol, Redis persistence (RDB + AOF), memory defragmentation, and eviction algorithms.",
      "impact": "Sub-millisecond token lookups and guaranteed atomic distributed locking across multi-pod microservices."
    },
    "sk-db-writes": {
      "title": "Heavy Distributed Writes",
      "icon": "🌪️",
      "level": "Level 2: Architecture Requirement",
      "done": "Selected distributed wide-column storage for append-heavy telemetry logs where write performance is the chief bottleneck.",
      "knowledge": "Masterless peer-to-peer ring topologies, partition keys vs clustering columns, tunable consistency levels (ONE, QUORUM), and commit log mechanics.",
      "impact": "Ingested continuous gigabyte-scale network event writes without write lock contention or single point of failure."
    },
    "sk-tech-cassandra": {
      "title": "Apache Cassandra",
      "icon": "🌪️",
      "level": "Level 3: Database Technology",
      "done": "Designed query-first Cassandra CQL tables with compound partition keys, tuning write consistency for high write availability.",
      "knowledge": "SSTables, Memtables, Bloom filters, compaction strategies (SizeTiered vs Leveled), and gossip protocol.",
      "impact": "Sustained continuous heavy write bursts during network outage recovery with zero dropped packets."
    },
    "sk-db-search": {
      "title": "Search & Inverted Indexing",
      "icon": "🔍",
      "level": "Level 2: Architecture Requirement",
      "done": "Integrated search engine clusters for fast multi-field searching, autocomplete, and aggregated log discovery across millions of records.",
      "knowledge": "Inverted index structures, tokenization, analyzers, TF-IDF / BM25 scoring, and sharding/replication topologies.",
      "impact": "Turned multi-second wildcard SQL LIKE queries into 30ms instantaneous full-text searches."
    },
    "sk-tech-elastic": {
      "title": "Elasticsearch Cluster",
      "icon": "🔍",
      "level": "Level 3: Database Technology",
      "done": "Configured Elasticsearch index mappings, custom edge-ngram analyzers, and Logstash filters for structured JSON ingestion.",
      "knowledge": "Lucene segment merging, JVM heap sizing (compressed oops), mapping types, and cluster shard balancing.",
      "impact": "Enabled instant sub-second search across 10M+ application logs during high-severity production outages."
    },
    "sk-db-graph": {
      "title": "Graphs, Nodes & Relationships",
      "icon": "🕸️",
      "level": "Level 2: Architecture Requirement",
      "done": "Modeled highly interconnected enterprise infrastructure topologies where recursive SQL JOINs would result in catastrophic query times.",
      "knowledge": "Index-free adjacency, labeled property graph data modeling, Cypher declarative query language, and graph traversal algorithms.",
      "impact": "Cut complex multi-hop dependency path queries from minutes in SQL to milliseconds in Neo4j."
    },
    "sk-tech-neo4j": {
      "title": "Neo4j Graph Database",
      "icon": "🕸️",
      "level": "Level 3: Database Technology",
      "done": "Implemented Cypher queries to traverse deep service dependencies, network topologies, and access control permission graphs.",
      "knowledge": "Neo4j Cypher optimization, pointer traversal, relationship properties, and graph memory management.",
      "impact": "Identified circular dependencies and blast radius of telecom service failures in real time."
    },
    "sk-db-olap": {
      "title": "Real-Time Telemetry & Heavy OLAP",
      "icon": "📊",
      "level": "Level 2: Architecture Requirement",
      "done": "Engineered columnar storage tables to run lightning-fast aggregations (SUM, AVG, COUNT) over billions of network telemetry records.",
      "knowledge": "Columnar data compression, vectorized execution, sparse primary indexing, and ReplicatedMergeTree partition pruning.",
      "impact": "Reduced complex monthly telemetry aggregation reporting from 45 minutes to 1.2 seconds."
    },
    "sk-tech-clickhouse": {
      "title": "ClickHouse Analytical Engine",
      "icon": "📊",
      "level": "Level 3: Database Technology",
      "done": "Created ClickHouse schemas with ReplicatedMergeTree engines, partitioned by month and sorted by telemetry device IDs.",
      "knowledge": "Column-oriented memory layouts, vector execution using SIMD instructions, data skipping indexes, and Kafka table engines.",
      "impact": "Achieved 8x data compression and 50x faster analytical dashboards for production monitoring."
    },
    "sk-java": {
      "title": "Core Java & JVM Internals",
      "icon": "☕",
      "level": "Level 1: Language Core",
      "done": "Engineered high-throughput enterprise backends using Java 8, 11, and 17, solving 469+ LeetCode algorithmic challenges.",
      "knowledge": "Deep JVM internals: execution engine, JIT compilation, bytecode, stack vs heap, garbage collector algorithms, and thread memory barriers.",
      "impact": "Zero concurrency race conditions in production and stable JVM heaps with low GC pause times."
    },
    "sk-java-concurrency": {
      "title": "High-Concurrency Multithreading",
      "icon": "⚙️",
      "level": "Level 2: Java Discipline",
      "done": "Built asynchronous data pipelines using custom thread pool executors, parallel streams, and non-blocking futures.",
      "knowledge": "Java Memory Model (JMM), volatile semantics, happens-before guarantees, CAS (Compare-And-Swap), and preventing deadlocks.",
      "impact": "Enabled multi-threaded ingestion processing 10,000+ records/sec without thread starvation or locking bottlenecks."
    },
    "sk-tech-completable": {
      "title": "CompletableFuture & Executors",
      "icon": "⚡",
      "level": "Level 3: Execution Tool",
      "done": "Orchestrated multi-service asynchronous API calls using CompletableFuture.allOf() with custom bounded ThreadPoolExecutors.",
      "knowledge": "Async callbacks, thread pool sizing formula (CPU cores * [1 + wait/compute]), and rejected execution handlers.",
      "impact": "Cut composite API response times from 900ms (sequential) to 180ms (concurrent)."
    },
    "sk-tech-locks": {
      "title": "Concurrent Collections & Locks",
      "icon": "🔒",
      "level": "Level 3: Execution Tool",
      "done": "Implemented lock-free atomic counters (AtomicLong, LongAdder) and ConcurrentHashMap for shared cache structures.",
      "knowledge": "Segment locking, ReentrantReadWriteLock, StampedLock optimistic reads, and avoiding false sharing.",
      "impact": "Guaranteed 100% thread safety without coarse synchronized locks slowing down throughput."
    },
    "sk-java-jvm": {
      "title": "JVM Memory Model & Garbage Collection",
      "icon": "🧠",
      "level": "Level 2: Java Discipline",
      "done": "Tuned JVM memory flags (-Xms, -Xmx, -XX:+UseG1GC, -XX:MaxGCPauseMillis) for low-latency production services.",
      "knowledge": "Young vs Old generations, Eden and Survivor spaces, mark-sweep-compact, GC roots, and analyzing GC logs.",
      "impact": "Eliminated stop-the-world GC pauses >500ms, keeping p99 application latency under 50ms."
    },
    "sk-tech-gc": {
      "title": "G1GC & JVM Tuning",
      "icon": "🧹",
      "level": "Level 3: Execution Tool",
      "done": "Configured G1GC parameters on production microservices to balance throughput against predictable pause times.",
      "knowledge": "Garbage-First region allocation, humongous objects, mixed collections, and survivor space ratios.",
      "impact": "Reduced GC CPU overhead from 12% to under 2.5% across 20+ production pods."
    },
    "sk-tech-profiling": {
      "title": "Heap Dumps & Thread Profiling",
      "icon": "🔬",
      "level": "Level 3: Execution Tool",
      "done": "Triaged production memory leaks and thread deadlocks using VisualVM, JProfiler, jcmd, and Eclipse MAT.",
      "knowledge": "Analyzing dominator trees, shallow vs retained heap sizes, thread dump states (BLOCKED, WAITING), and thread contention.",
      "impact": "Fixed a recurring out-of-memory issue in an unclosed stream consumer within 2 hours of triage."
    },
    "sk-java-modern": {
      "title": "Modern Java 8 / 11 / 17 Idioms",
      "icon": "✨",
      "level": "Level 2: Java Discipline",
      "done": "Refactored legacy code to modern Java 17 features including records, pattern matching, sealed classes, and functional streams.",
      "knowledge": "Functional interfaces (Predicate, Function, Consumer), immutable records, switch expressions, and stream collector reducers.",
      "impact": "Cut boilerplate code by 40% while making domain models immutable and thread-safe by default."
    },
    "sk-tech-streams": {
      "title": "Streams, Lambdas & Optional",
      "icon": "🌊",
      "level": "Level 3: Execution Tool",
      "done": "Replaced error-prone null checks and nested for-loops with clean declarative Stream pipelines and Optional monads.",
      "knowledge": "Stream pipeline lazy evaluation, intermediate vs terminal operations, custom collectors, and Optional mapping.",
      "impact": "Completely wiped out NullPointerExceptions across 15+ backend repositories."
    },
    "sk-tech-dsa": {
      "title": "Data Structures & Algorithms (469+ Solved)",
      "icon": "🧩",
      "level": "Level 3: Execution Tool",
      "done": "Mastered algorithmic problem-solving with 469+ verified problems solved on LeetCode covering dynamic programming, graphs, and trees.",
      "knowledge": "Time and space complexity (Big-O), sliding window, two-pointer, BFS/DFS, Dijkstra, trie, and disjoint-set union.",
      "impact": "Optimized core routing lookup algorithms from O(N^2) to O(N log N), handling 100x traffic scaling with ease."
    },
    "sk-backend": {
      "title": "Backend Frameworks & Architecture",
      "icon": "🏛️",
      "level": "Level 1: Microservices",
      "done": "Designed and implemented enterprise-grade Spring Boot microservices following domain-driven design and architectural patterns.",
      "knowledge": "Inversion of Control (IoC), Dependency Injection, Spring Bean lifecycles, AOP proxies, and clean onion architecture.",
      "impact": "Delivered resilient, loosely coupled microservices powering high-volume British Telecom & Three UK applications."
    },
    "sk-bk-spring": {
      "title": "Spring Boot Microservices & Ecosystem",
      "icon": "🍃",
      "level": "Level 2: Framework Discipline",
      "done": "Built production REST APIs with Spring Boot 3, Spring Data JPA, Actuator health endpoints, and Spring Security.",
      "knowledge": "Spring auto-configuration mechanics, custom condition annotations, configuration properties, and transaction managers.",
      "impact": "Standardized backend service architecture, reducing onboarding time for new features from weeks to days."
    },
    "sk-tech-springrest": {
      "title": "Spring Boot 3 REST APIs",
      "icon": "🌐",
      "level": "Level 3: Framework Tool",
      "done": "Developed RESTful web services with comprehensive request validation, global exception handlers, and OpenAPI specifications.",
      "knowledge": "HTTP status code conventions, @ControllerAdvice, Bean Validation (@Valid, @NotNull), and ResponseEntity builders.",
      "impact": "Clean, predictable API contracts consumed seamlessly by frontend portals and third-party integrations."
    },
    "sk-tech-jpa": {
      "title": "Spring Data JPA & Hibernate",
      "icon": "🗄️",
      "level": "Level 3: Framework Tool",
      "done": "Engineered persistent domain entities, mapped relationships, and optimized query execution with custom JPQL and entity graphs.",
      "knowledge": "Hibernate dirty checking, first and second-level caching, resolving N+1 select queries with JOIN FETCH, and optimistic locking.",
      "impact": "Prevented severe database connection storms by eliminating N+1 query patterns during bulk batch processing."
    },
    "sk-tech-security": {
      "title": "Spring Security & JWT / OAuth2",
      "icon": "🛡️",
      "level": "Level 3: Framework Tool",
      "done": "Configured stateless security filters validating JWT tokens, role-based access control (RBAC), and CORS/CSRF headers.",
      "knowledge": "SecurityFilterChain bean configuration, OncePerRequestFilter, AuthenticationManager, and JWT claims signing.",
      "impact": "Zero unauthorized data access incidents and secure enterprise single sign-on across all internal portal endpoints."
    },
    "sk-bk-arch": {
      "title": "Distributed Architecture & Patterns",
      "icon": "📐",
      "level": "Level 2: Framework Discipline",
      "done": "Architected distributed systems applying proven Gang of Four and microservice architectural patterns to handle scale.",
      "knowledge": "Saga orchestrations, compensating transactions, CQRS, event sourcing, circuit breakers, and design pattern tradeoffs.",
      "impact": "Maintained data integrity across multi-service business transactions without needing fragile 2-phase distributed locks."
    },
    "sk-tech-saga": {
      "title": "Orchestration Saga Pattern",
      "icon": "🔀",
      "level": "Level 3: Architecture Tool",
      "done": "Implemented a centralized Saga orchestrator managing order workflows with automated rollback compensation upon downstream failures.",
      "knowledge": "State machine transitions, idempotent compensation handlers, and timeout recovery policies.",
      "impact": "Zero orphaned orders or incomplete provisioning states across 4 interconnected microservices."
    },
    "sk-tech-gof": {
      "title": "Factory, Adapter, Strategy & Singleton",
      "icon": "🧩",
      "level": "Level 3: Architecture Tool",
      "done": "Applied GoF design patterns: Strategy pattern for pluggable payment/telecom rules, Factory for client builders, and Adapter for legacy APIs.",
      "knowledge": "Open/Closed Principle, Liskov Substitution, composition over inheritance, and eliminating giant if-else chains.",
      "impact": "Adding new telecom business rules requires adding one isolated class without touching existing production code."
    },
    "sk-messaging": {
      "title": "Distributed Messaging & Streams",
      "icon": "📨",
      "level": "Level 1: Event-Driven",
      "done": "Engineered real-time pub/sub event streaming pipelines handling millions of events daily between decoupled services.",
      "knowledge": "Broker topologies, partitions, log offsets, consumer lag, producer acknowledgments (acks=all), and message ordering.",
      "impact": "Completely decoupled ingestion from processing, absorbing traffic spikes of 10x without service degradation."
    },
    "sk-msg-kafka": {
      "title": "Apache Kafka Event Streaming",
      "icon": "🌊",
      "level": "Level 2: Messaging Discipline",
      "done": "Built Spring for Apache Kafka producers and consumers, configuring partition strategies and consumer group rebalances.",
      "knowledge": "Kafka consumer poll loop, commit offsets (manual vs auto), partition rebalance listeners, and message serialization.",
      "impact": "Zero data loss with strict at-least-once delivery guarantees across high-throughput telemetry streams."
    },
    "sk-tech-kafkagroups": {
      "title": "Consumer Groups & Partitions",
      "icon": "👥",
      "level": "Level 3: Messaging Tool",
      "done": "Optimized Kafka partition keys to ensure strict per-device message ordering while distributing partitions across consumer pods.",
      "knowledge": "Murmur2 hash partitioner, max.poll.interval.ms tuning, and scaling consumer instances up to partition counts.",
      "impact": "Linear horizontal scaling: adding 3 consumer pods tripled processing throughput in under 30 seconds."
    },
    "sk-tech-alertingapp": {
      "title": "Centralized Alerting Engine (Kafka)",
      "icon": "🚨",
      "level": "Level 3: Messaging Tool",
      "done": "Built an Alerting module where all backend microservices publish Kafka events to trigger automated Emails, JIRA tickets, and Teams channel notifications.",
      "knowledge": "Event throttling to prevent notification flood storms, webhook dispatches, and async Kafka consumer pipelines.",
      "impact": "Instant detection of data loss, slow ingestion lag, or volume drops (<20% of normal) before business clients notice."
    },
    "sk-msg-resilience": {
      "title": "Message Resilience & Error Handling",
      "icon": "🛡️",
      "level": "Level 2: Messaging Discipline",
      "done": "Configured robust dead-letter topic routing, exponential backoff retries, and deduplication logic for malformed messages.",
      "knowledge": "Poison pill handling, DLT consumer patterns, idempotency keys, and circuit breaker trip thresholds.",
      "impact": "Unprocessable bad payload messages never crash the consumer loop or block the processing of valid downstream traffic."
    },
    "sk-tech-dlq": {
      "title": "Dead-Letter Queues & Retries",
      "icon": "🔁",
      "level": "Level 3: Messaging Tool",
      "done": "Configured Spring Kafka SeekToCurrentErrorHandler with DeadLetterPublishingRecoverer routing failed records to dead-letter topics.",
      "knowledge": "Backoff intervals, retry exhaustion callbacks, and inspecting header metadata containing stack traces.",
      "impact": "Automatic recovery from transient network glitches and zero message drop for unhandled exceptions."
    },
    "sk-tech-idempotence": {
      "title": "Idempotent Consumer Processing",
      "icon": "🎯",
      "level": "Level 3: Messaging Tool",
      "done": "Implemented idempotency check using Redis key TTLs to ensure duplicate Kafka redeliveries do not cause repeated writes.",
      "knowledge": "Exactly-once semantics (EOS), producer idempotence (enable.idempotence=true), and transactional consumer patterns.",
      "impact": "100% duplicate-free billing records even during chaotic network reconnect storms."
    },
    "sk-cloud": {
      "title": "Cloud, Containers & CI/CD",
      "icon": "☁️",
      "level": "Level 1: DevOps & Infra",
      "done": "Containerized backend workloads with multi-stage Docker builds and automated continuous integration deployments to Kubernetes.",
      "knowledge": "Linux cgroups, namespaces, image layer caching, container security, Helm charts, and GitOps workflows.",
      "impact": "Eliminated environment inconsistency and enabled zero-downtime rolling releases for enterprise clients."
    },
    "sk-cld-containers": {
      "title": "Docker & Container Optimization",
      "icon": "🐳",
      "level": "Level 2: DevOps Discipline",
      "done": "Created lean multi-stage Dockerfiles running on lightweight Alpine / Distroless JRE images under dedicated non-root service users.",
      "knowledge": "Layer ordering for Docker build cache, multi-stage builds, non-root security principles, and setting JVM container memory limits.",
      "impact": "Shrunk Docker image sizes from 750MB to 160MB and eliminated container security vulnerabilities."
    },
    "sk-tech-docker": {
      "title": "Multi-Stage Non-Root Docker",
      "icon": "📦",
      "level": "Level 3: DevOps Tool",
      "done": "Wrote production Dockerfiles separating build dependencies from runtime binaries, passing strict enterprise security scans.",
      "knowledge": "USER directive, chown permissions, COPY --from=builder, and JVM MaxRAMPercentage container flags.",
      "impact": "Passed 100% of corporate security audits and sped up CI container build times by 4x."
    },
    "sk-tech-harbor": {
      "title": "Harbor Enterprise Registry",
      "icon": "🚢",
      "level": "Level 3: DevOps Tool",
      "done": "Configured automated image pushes and vulnerability scanning with Clair / Trivy integrated into Harbor registry.",
      "knowledge": "Image tagging conventions (semantic versioning + git SHA), vulnerability severity thresholds, and image retention policies.",
      "impact": "Blocked deployment of images containing critical CVEs before they ever reached Kubernetes clusters."
    },
    "sk-cld-k8s": {
      "title": "Kubernetes Orchestration & Helm",
      "icon": "☸️",
      "level": "Level 2: DevOps Discipline",
      "done": "Deployed and orchestrated microservices across Kubernetes clusters with automated health probes and rolling updates.",
      "knowledge": "Pods, Deployments, Services, ConfigMaps, Secrets, Liveness/Readiness probes, and resource requests vs limits.",
      "impact": "Achieved 99.95% application uptime with automatic pod restarts upon memory exhaustion."
    },
    "sk-tech-k8sdeploy": {
      "title": "K8s Pods, Services & Probes",
      "icon": "🎯",
      "level": "Level 3: DevOps Tool",
      "done": "Authored Kubernetes YAML manifests with Spring Boot Actuator /health/readiness and /health/liveness probes.",
      "knowledge": "InitialDelaySeconds, periodSeconds, failureThreshold, and graceful shutdown handling with SIGTERM.",
      "impact": "Zero dropped user requests during pod redeployments and rolling upgrades."
    },
    "sk-tech-hpa": {
      "title": "HPA & Rolling Deployments",
      "icon": "📈",
      "level": "Level 3: DevOps Tool",
      "done": "Configured Horizontal Pod Autoscaler based on CPU and memory thresholds to scale from 2 to 10 pods during traffic surges.",
      "knowledge": "Metrics Server, targetCPUUtilizationPercentage, rolling update maxSurge and maxUnavailable settings.",
      "impact": "Seamlessly absorbed holiday traffic surges without manual engineer intervention."
    },
    "sk-cld-cicd": {
      "title": "Continuous Integration & Release",
      "icon": "🔄",
      "level": "Level 2: DevOps Discipline",
      "done": "Built automated Jenkins CI/CD pipelines running unit tests, SonarQube quality analysis, Docker builds, and deployment triggers.",
      "knowledge": "Declarative Jenkinsfile syntax, parallel stage execution, artifact archiving, and secret credential binding.",
      "impact": "Reduced release deployment cycle times from hours of manual steps to a 7-minute automated pipeline."
    },
    "sk-tech-jenkins": {
      "title": "Jenkins Pipelines as Code",
      "icon": "👨‍🔧",
      "level": "Level 3: DevOps Tool",
      "done": "Maintained declarative Jenkinsfile pipelines versioned directly inside application source code repositories.",
      "knowledge": "Pipeline stages, post-build cleanup, Slack/Email build failure webhooks, and parameterized build triggers.",
      "impact": "Complete auditability and repeatability of every production artifact deployment."
    },
    "sk-tech-git": {
      "title": "Git, Branching & GitOps",
      "icon": "🐙",
      "level": "Level 3: DevOps Tool",
      "done": "Enforced Git feature branch workflows with pull request reviews, rebasing, and automated branch protection rules.",
      "knowledge": "Git merge vs rebase, cherry-picking, resolving merge conflicts, and conventional semantic commit messages.",
      "impact": "Clean, linear release history with zero accidental overwrite of production code."
    },
    "sk-quality": {
      "title": "Testing & Observability",
      "icon": "🛡️",
      "level": "Level 1: Quality & Ops",
      "done": "Maintained high software quality standards with automated test suites and production telemetry monitoring.",
      "knowledge": "Test pyramid (unit, integration, e2e), code coverage metrics, Grafana dashboards, PromQL, and ELK log correlation.",
      "impact": "Prevented regressions and cut production Mean Time to Resolution (MTTR) by 60% through centralized log tracing."
    },
    "sk-qa-testing": {
      "title": "Automated Testing Frameworks",
      "icon": "🧪",
      "level": "Level 2: Testing Discipline",
      "done": "Wrote thorough unit and integration test suites using JUnit 5, Mockito, and Testcontainers for real database tests.",
      "knowledge": "Given-When-Then BDD style, mocking dependencies, argument captors, and ephemeral Docker test environments.",
      "impact": "Maintained >85% code coverage across core business logic services, catching bugs before staging."
    },
    "sk-tech-junit": {
      "title": "JUnit 5 & Mockito Mocks",
      "icon": "🎯",
      "level": "Level 3: Testing Tool",
      "done": "Authored parameterized tests, mocked external API clients with Mockito, and verified state transitions.",
      "knowledge": "@ParameterizedTest, @ValueSource, verify() method invocations, and doThrow() exception testing.",
      "impact": "Deterministic, fast test suites running in under 45 seconds during CI builds."
    },
    "sk-tech-testcontainers": {
      "title": "Testcontainers & WireMock",
      "icon": "🗃️",
      "level": "Level 3: Testing Tool",
      "done": "Spun up real PostgreSQL and Kafka Docker containers in integration tests to verify database migrations and serialization.",
      "knowledge": "DynamicPropertySource, lifecycle management of test containers, and stubbing downstream HTTP endpoints with WireMock.",
      "impact": "Caught schema migration and serialization bugs locally without needing a shared test environment."
    },
    "sk-qa-obs": {
      "title": "Production Tracing & Observability",
      "icon": "📊",
      "level": "Level 2: Testing Discipline",
      "done": "Configured Grafana dashboards, Micrometer metrics, and ELK log tracing for end-to-end production visibility.",
      "knowledge": "RED metrics (Rate, Errors, Duration), log correlation IDs, Kibana queries, and SonarQube quality gate thresholds.",
      "impact": "Triage production incidents in minutes by searching correlation IDs across all distributed service logs."
    },
    "sk-tech-grafana": {
      "title": "Grafana Metrics & PromQL",
      "icon": "📈",
      "level": "Level 3: Testing Tool",
      "done": "Built real-time Grafana operational dashboards graphing HTTP throughput, p95/p99 response latency, and JVM heap utilization.",
      "knowledge": "PromQL queries, rate() functions, dashboard variable filters, and configuring alert thresholds.",
      "impact": "Immediate visual detection of latency spikes or error spikes before clients report issues."
    },
    "sk-tech-elk": {
      "title": "ELK Stack Distributed Tracing",
      "icon": "🔎",
      "level": "Level 3: Testing Tool",
      "done": "Integrated Logback with Logstash JSON encoders, attaching unique requestId correlation tokens to all log statements.",
      "knowledge": "Elasticsearch cluster log indices, Logstash grok filters, and tracing user requests end-to-end across 5 microservices.",
      "impact": "Drastically cut Mean Time to Detect (MTTD) during production triage from hours to minutes."
    },
    "sk-tech-sonar": {
      "title": "SonarQube Quality Gates",
      "icon": "🛡️",
      "level": "Level 3: Testing Tool",
      "done": "Enforced quality gates in CI pipelines requiring zero critical security vulnerabilities, zero code smells, and >80% coverage.",
      "knowledge": "Static code analysis, cyclomatic complexity metrics, security hotspot audits, and technical debt calculation.",
      "impact": "Prevented technical debt accumulation and eliminated SQL injection / security flaws before code merge."
    }
  }
}

with open('assets/data/skills_cascade.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2)

print('Done writing assets/data/skills_cascade.json')
