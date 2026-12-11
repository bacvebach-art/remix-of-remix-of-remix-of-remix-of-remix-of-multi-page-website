import { createFileRoute } from "@tanstack/react-router";
import { ReasoningPanel } from "@/components/mat-vong/MvPanels";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/mat-vong/suy-luan")({head:()=>pageHead("Xác nhận suy luận","Trình bày suy luận toàn vụ án, gửi QTV chấm điểm và nhận thưởng Hòa kim."),component:Page});
function Page(){return <div><h1 className="doc-heading-major"><span>Xác nhận suy luận</span></h1><ReasoningPanel /></div>;}