# JobMatch

Web platforma za pronalazak posla. Frontend i backend su odvojene aplikacije u istom npm workspace repozitorijumu.

JobMatch koristi Neo4j za modelovanje kandidata, kompanija, oglasa i preporuka, dok se Cassandra koristi za čuvanje aktivnosti i analitike.

## Struktura

```text
apps/
  web/        Next.js frontend (port 3000)
  api/        Express + TypeScript backend (port 4000)
infrastructure/
  neo4j/      Cypher šema i kasnije seed podaci
```

Frontend komunicira isključivo sa Express API-jem. API će povezivati Neo4j za aktivne poslovne podatke i Cassandru za događaje i analitiku.

## Lokalno pokretanje

```powershell
npm run dev:web
npm run dev:api
```

Provera backend-a je dostupna na `http://localhost:4000/api/health`.

## Tim

- Milos Dimitrijevic - integracija, oglasi i prijave
- Aleksije Djumic - Neo4j i preporuke
- Mateja Zivadinovic - Cassandra i analitika

## Tehnologije

- Next.js
- Express
- Neo4j
- Cassandra
- Docker Compose
- TypeScript
