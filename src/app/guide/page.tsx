import type { Metadata } from "next";
import FirstTimerGuide from "@/components/FirstTimerGuide";

export const metadata: Metadata = {
  title: "คู่มือมือใหม่ | Japan Trip Planner",
  description: "เช็กลิสต์ก่อนบิน ขั้นตอนวันแรกที่นาริตะ มารยาท แอปที่ควรมี และเรื่องเงิน สำหรับทริปโตเกียว & คามาคุระ",
};

export default function GuidePage() {
  return <FirstTimerGuide />;
}
