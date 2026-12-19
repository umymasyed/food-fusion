import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { closeDatabase } from "./database/pool";
async function main() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("v1");
  await app.listen(Number(process.env.API_PORT || 4000), "127.0.0.1");
  for (const signal of ["SIGTERM", "SIGINT"] as const) {
    process.once(signal, async () => { await app.close(); await closeDatabase(); });
  }
}
void main();
