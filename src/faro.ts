import { initializeFaro, getWebInstrumentations } from "@grafana/faro-web-sdk";
import { TracingInstrumentation } from "@grafana/faro-web-tracing";

export const faro = initializeFaro({
  url: "https://stick-showcase-reaching-action.trycloudflare.com/collect ",
  apiKey: "weather-app-faro-secret-2026",
  app: {
    name: "react-weather-app",
    version: "1.0.0",
    environment: "production",
  },
  instrumentations: [
    ...getWebInstrumentations({
      captureConsole: true,
    }),
    new TracingInstrumentation(),
  ],
});
