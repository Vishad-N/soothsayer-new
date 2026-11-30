import { FlowPage, flowMetadata } from "@/components/flow/Flow";

const KEY = "building-digital-competency-webinar";

export const metadata = flowMetadata(KEY, "/building-digital-competency-webinar");

export default function Page() {
  return <FlowPage pageKey={KEY} />;
}
