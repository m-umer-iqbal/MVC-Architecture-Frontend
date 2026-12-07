import { ChannelScreen } from "../../ui/screens";

export default async function ChannelPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return <ChannelScreen username={username} />;
}
