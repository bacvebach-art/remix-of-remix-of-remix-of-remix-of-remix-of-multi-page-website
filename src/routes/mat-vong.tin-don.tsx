import { createFileRoute } from "@tanstack/react-router";
import { RumorPanel } from "@/components/mat-vong/MvPanels";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/mat-vong/tin-don")({head:()=>pageHead("Tin đồn Mật Vọng","Loan truyền tin tức có kiểm duyệt và điều tra người tung tin."),component:Page});
function Page(){return <div><h1 className="doc-heading-major"><span>Tin đồn</span></h1><RumorPanel /></div>;}