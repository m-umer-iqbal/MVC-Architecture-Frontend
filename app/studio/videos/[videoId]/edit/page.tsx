import { EditVideoScreen } from "../../../../ui/screens";

export default async function EditVideoPage({
  params,
}: {
  params: Promise<{ videoId: string }>;
}) {
  const { videoId } = await params;
  return <EditVideoScreen videoId={videoId} />;
}
