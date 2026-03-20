import { FileUploader, UploadCard } from "@/components/domain/system-components";

export default function UploadsPage() {
  return <div className="space-y-4"><h1 className="text-3xl font-semibold">Upload Manager</h1><FileUploader /><div className="grid gap-3 md:grid-cols-3">{[1,2,3,4].map(i=><UploadCard key={i} name={`file-${i}.png`} />)}</div></div>;
}
