import { notFound } from "next/navigation";
import DemoBill from "@/modules/billing/DemoBill";
export default async function Page({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const id = (await params).orderId;
  if (!/^T([1-9]|1[0-8])$/.test(id)) notFound();
  return <DemoBill table={Number(id.slice(1))} />;
}
