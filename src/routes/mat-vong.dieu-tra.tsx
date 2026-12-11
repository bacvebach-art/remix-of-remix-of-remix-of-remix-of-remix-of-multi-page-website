import { createFileRoute } from "@tanstack/react-router";
import { InvestigationPanel } from "@/components/mat-vong/MvPanels";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/mat-vong/dieu-tra")({head:()=>pageHead("Phát lệnh điều tra","Dùng Mật Vọng lệnh thu thập manh mối và phong tỏa dấu vết."),component:Page});
function Page(){return <div><h1 className="doc-heading-major"><span>Phát lệnh điều tra</span></h1><InvestigationPanel /></div>;}