import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { services } from "@/data/services";
import { serviceMetadata } from "@/lib/document";
import { serviceBySlug } from "@/lib/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug.en }));

export async function generateMetadata({ params }: Props) {
  const service = serviceBySlug((await params).slug, "en");
  return service ? serviceMetadata(service, "en") : {};
}

export default async function Page({ params }: Props) {
  const service = serviceBySlug((await params).slug, "en");
  if (!service) notFound();
  return <ServicePage service={service} locale="en" />;
}
