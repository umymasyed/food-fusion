# ADR 0001: Independent apps, shared packages, staged backend

Accepted for the development baseline. Use npm + Turborepo instead of maintaining two orchestrators (Nx is not included). Each role publishes independently; shared packages are source imports rather than deployed processes. Begin backend implementation with a NestJS API and a standalone jobs worker. Separate further domain services only as deployment and ownership requirements become clear. PostgreSQL stores durable data and Redis handles queues/realtime coordination; neither browser storage nor cache is authoritative.
