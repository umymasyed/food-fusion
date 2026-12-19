import { http, HttpResponse } from "msw";
export const handlers = [
  http.get("*/api/menu", () =>
    HttpResponse.json([{ id: "P01", name: "Paneer tikka", pricePaise: 25000 }]),
  ),
];
