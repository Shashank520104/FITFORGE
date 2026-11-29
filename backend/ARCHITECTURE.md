# FITFORGE - Production System Architecture

```mermaid
flowchart TB
    %% ==========================================
    %% 1. CLIENT TIER
    %% ==========================================
    subgraph Client_Tier ["1. CLIENT TIER"]
        direction LR
        WebClient["Web Client<br/>(React / Next.js)"]
        MobileClient["Mobile App<br/>(React Native)"]
    end

    %% ==========================================
    %% 2. INGRESS & EDGE TIER
    %% ==========================================
    subgraph Ingress_Tier ["2. INGRESS & SECURITY EDGE"]
        Nginx["Reverse Proxy (Nginx / Cloudflare)<br/>• TLS 1.3 / SSL Termination<br/>• DDoS Protection & IP Whitelisting<br/>• Gzip / Brotli Payload Compression<br/>• Request Forwarding (X-Forwarded-For)"]
    end

    Client_Tier -->|"1. HTTPS REST / JSON Requests"| Nginx

    %% ==========================================
    %% 3. APPLICATION SERVER (MODULAR MONOLITH)
    %% ==========================================
    subgraph App_Server ["3. APPLICATION SERVER: MODULAR MONOLITH (Node.js + TypeScript + Express)"]
        
        %% Middleware Pipeline
        subgraph Middleware_Pipeline ["Security & Ingress Middleware Pipeline"]
            direction LR
            Helmet["Helmet<br/>(HTTP Headers)"]
            CORS["CORS Guard<br/>(Domain Whitelist)"]
            RateLimiter["Rate Limiter (Redis-Backed)<br/>• /auth: 5 req/min<br/>• /ai: 10 req/hr<br/>• /api: 100 req/min"]
            AuthGuard["Auth & RBAC Middleware<br/>• JWT Verification (Bearer)<br/>• Role Guard (User / Trainer / Admin)"]
            ZodVal["Zod Validation Pipeline<br/>• Strict Schema Validation<br/>• NoSQL Injection Sanitization"]
            CentralError["Central Error Handler<br/>• AppError Formatter<br/>• Strips Stacks in Prod"]
        end

        %% Domain Modules
        subgraph Domain_Modules ["Decoupled Domain Modules (Clean Layered Architecture)"]
            
            subgraph Auth_Module ["Auth & Identity Module"]
                AuthController["AuthController"]
                AuthService["AuthService<br/>• bcrypt Hashing (Salt 12)<br/>• Access JWT (15m Expire)<br/>• Refresh Token Rotation (7d)"]
                AuthController --> AuthService
            end

            subgraph User_Module ["User & Health Profile Module"]
                UserController["UserController"]
                UserService["UserService<br/>• Mifflin-St Jeor BMR Formula<br/>• TDEE Calculation (Activity Mult)<br/>• Indian Diet Preferences Profile"]
                UserController --> UserService
            end

            subgraph Workout_Module ["Workout & Tracking Module"]
                WorkoutController["WorkoutController"]
                WorkoutService["WorkoutService<br/>• Workout Plan Builder<br/>• Active Session Logger<br/>• 1RM Brzycki Volume Engine"]
                WorkoutController --> WorkoutService
            end

            subgraph Nutrition_Module ["Indian Nutrition & Diet Module"]
                NutritionController["NutritionController"]
                NutritionService["NutritionService<br/>• Indian Food Macro Tracker<br/>• Dal/Paneer/Roti/Rice Portions<br/>• Daily Calorie/Macro Rollups"]
                NutritionController --> NutritionService
            end

            subgraph Progress_Module ["Progress & Analytics Module"]
                ProgressController["ProgressController"]
                ProgressService["ProgressService<br/>• Body Measurement History<br/>• Personal Record (PR) Badges<br/>• Workout Streak Tracking"]
                ProgressController --> ProgressService
            end

            subgraph AI_Module ["AI & RAG Orchestration Module"]
                AIController["AIController"]
                AIService["AIService<br/>• Prompt Sanitizer & Guardrails<br/>• User Context Builder<br/>• RAG Semantic Retriever Engine"]
                AIController --> AIService
            end

        end

        %% Queue Dispatcher
        subgraph Queue_Producer ["Asynchronous Task Dispatcher"]
            BullProducer["BullMQ Job Dispatcher<br/>(Offloads Heavy / Async Work)"]
        end

        %% Data Access Layer
        subgraph Data_Access ["Data Access Layer (Mongoose ODM)"]
            MongooseORM["Mongoose Schemas & Repositories<br/>• Strict Schema Validation<br/>• Compound Indexes<br/>• Connection Pooling (maxPool: 50)"]
        end

        %% Middleware to Modules flow
        Nginx -->|"2. Secure Ingress"| Helmet
        Helmet --> CORS --> RateLimiter --> AuthGuard --> ZodVal
        ZodVal -->|"3. Clean Request Dispatch"| AuthController & UserController & WorkoutController & NutritionController & ProgressController & AIController

        %% Modules to Internal Dependencies
        Domain_Modules -->|"Catches Failures"| CentralError
        Domain_Modules -->|"Enqueues Async Jobs"| BullProducer
        Domain_Modules -->|"Queries & Mutations"| MongooseORM
    end

    %% ==========================================
    %% 4. PERSISTENCE & CACHING TIER
    %% ==========================================
    subgraph Storage_Tier ["4. PERSISTENCE, CACHE & VECTOR TIER"]
        
        RedisCache[("Redis 7 (In-Memory Cache & Key-Value)<br/>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━<br/>• Rate Limit Sliding-Window Store<br/>• Refresh Token Family & Blacklist<br/>• Cache-Aside: Indian Food & Exercises (TTL 24h)<br/>• User Daily Macro Summary (TTL 15m)")]

        MongoDB[("MongoDB Atlas (Primary Replica Set)<br/>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━<br/>• users: { email: 1 } (Unique)<br/>• workout_logs: { userId: 1, loggedDate: -1 }<br/>• foods: { name: 'text', regionalNames: 'text' }<br/>• progress: { userId: 1, recordedAt: -1 }<br/>• workout_plans & meal_plans collections")]

        VectorDB[("Vector Database (Atlas Vector Search / Pinecone)<br/>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━<br/>• Indian Nutrition Knowledge Embeddings<br/>• Exercise Form & Biomechanics Knowledge<br/>• Top-K Semantic Similarity Search")]
    end

    %% ==========================================
    %% 5. ASYNCHRONOUS BACKGROUND WORKERS
    %% ==========================================
    subgraph Async_Worker_Tier ["5. ASYNCHRONOUS WORKER TIER (BullMQ Workers)"]
        BullWorker["BullMQ Worker Engine (Node.js Process)<br/>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━<br/>• Job 1: Morning Workout & Meal Logging Push Reminders<br/>• Job 2: Nightly Volume Rollup & Streak Aggregator<br/>• Job 3: Transactional Email Queue (Retry + Backoff)"]
    end

    %% ==========================================
    %% 6. EXTERNAL SERVICES & CLOUD STORAGE
    %% ==========================================
    subgraph External_Services ["6. EXTERNAL SERVICES & CLOUD STORAGE"]
        S3Bucket[("AWS S3 / Cloudinary<br/>(Object Storage)<br/>• Progress Photos<br/>• Exercise Form Media")]

        LLMProvider["LLM API (OpenAI / Gemini)<br/>• Temperature: 0.3<br/>• Guardrailed Inference"]

        NotifGateway["Notification Gateways<br/>• Firebase Cloud Messaging (Push)<br/>• Resend / SendGrid (Email)"]
    end

    %% ==========================================
    %% DATA FLOW INTERCONNECTIONS
    %% ==========================================

    %% Redis Cache-Aside & Rate Limiting
    RateLimiter <-->|"Check Token Bucket"| RedisCache
    AuthService <-->|"Store & Verify Refresh Tokens / Blacklist"| RedisCache
    NutritionService <-->|"4. Cache-Aside: Get/Set Food Queries (Sub-2ms)"| RedisCache

    %% Primary DB Connections
    MongooseORM <-->|"5. Read/Write Persistent Documents"| MongoDB

    %% Direct S3 Pre-Signed Uploads
    Domain_Modules -->|"6a. Generate Pre-Signed S3 PUT URL (5m Expire)"| S3Bucket
    Client_Tier -.->|"6b. Direct Binary Upload to S3 (Bypasses Node.js Thread)"| S3Bucket

    %% Asynchronous BullMQ Queue Flow
    BullProducer -->|"7a. Push Jobs to Redis Queue"| RedisCache
    RedisCache -->|"7b. Pull Pending Jobs"| BullWorker
    BullWorker -->|"7c. Dispatch Emails / Push Alerts"| NotifGateway
    BullWorker -->|"7d. Write Nightly Analytics Rollups"| MongoDB

    %% AI / RAG Flow
    AIService <-->|"8a. Semantic Vector Retrieval (Top-3 Facts)"| VectorDB
    AIService -->|"8b. Dispatch Guardrailed Prompt + Context"| LLMProvider
    LLMProvider -->|"8c. Grounded Structured Output"| AIService
```
