import { connectToNeo4j, neo4jDriver } from "./Config/Neo4jConnection.js";

async function main(): Promise<void> {
  try {
    await connectToNeo4j();
    console.log("Uspešna konekcija sa Neo4j bazom.");
  } catch (error) {
    console.error("Konekcija sa Neo4j bazom nije uspela:", error);
    process.exitCode = 1;
  } finally {
    await neo4jDriver.close();
  }
}

void main();