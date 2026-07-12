import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/service-detail";
import { getService } from "@/lib/services-data";

const service = getService("solar-design");

export const Route = createFileRoute("/services/solar-design")({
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
