import { FlowPage, flowMetadata } from "@/components/flow/Flow";

const KEY = "ai-driven-digital-transformation-in-manufacturing-webinar";

export const metadata = flowMetadata(KEY, "/ai-driven-digital-transformation-in-manufacturing-webinar");

export default function Page() {
  return <FlowPage pageKey={KEY} />;
}
