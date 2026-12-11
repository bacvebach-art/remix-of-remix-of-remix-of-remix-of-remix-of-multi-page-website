import { createFileRoute } from "@tanstack/react-router";
import { MvAdmin } from "@/components/mat-vong/MvAdmin";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/mat-vong/qtv")({validateSearch:(search:Record<string,unknown>):{q?:string}=>typeof search["q"]==="string" ? {q:search["q"]} : {},head:()=>{const head=pageHead("QTV Mật Vọng","Quản lý quyền chính tuyến, ngày vụ án, manh mối, tin đồn và suy luận.");return {meta:[...head.meta,{name:"robots",content:"noindex"}]};},component:Page});
function Page(){return <div><h1 className="doc-heading-major"><span>Sổ QTV Mật Vọng</span></h1><MvAdmin /></div>;}