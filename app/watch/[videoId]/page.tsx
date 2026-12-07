import { WatchScreen } from "../../ui/screens";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ videoId: string }>;
}) {
  const { videoId } = await params;
  return <WatchScreen videoId={videoId} />;
}
