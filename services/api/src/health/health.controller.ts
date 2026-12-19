import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import { database } from "../database/pool";
@Controller("health")
export class HealthController {
  @Get("live")
  live() { return { status: "ok", service: "food-fusion-api" }; }

  @Get("ready")
  async ready() {
    try {
      await database().query("SELECT 1");
      return { status: "ready", postgres: "connected" };
    } catch {
      throw new ServiceUnavailableException({ status: "unavailable", postgres: "not connected" });
    }
  }
}
