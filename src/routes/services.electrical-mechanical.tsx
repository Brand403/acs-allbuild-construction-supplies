import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/service-detail";
import { getService } from "@/lib/services-data";

const service = getService("electrical-mechanical");

export const Route = createFileRoute("/services/electrical-mechanical")({
  head: () => ({
    meta: [
      { title: `${service.title} | Newgen Engineering` },
      { name: "description", content: service.overview },
      { property: "og:title", content: service.title },
      { property: "og:description", content: service.tagline },
    ],
  }),
  component: () => <ServiceDetail service={service} />,
});
