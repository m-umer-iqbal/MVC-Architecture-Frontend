import { PlaylistDetailScreen } from "../../ui/screens";

export default async function PlaylistPage({
  params,
}: {
  params: Promise<{ playlistId: string }>;
}) {
  const { playlistId } = await params;
  return <PlaylistDetailScreen playlistId={playlistId} />;
}
