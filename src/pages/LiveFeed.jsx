import { useLiveFeed } from '../hooks/useLiveFeed';

export default function LiveFeed() {
  const { items } = useLiveFeed();

  return (
    <div>
      <h1>Live Feed</h1>
      {items.map((item, i) => <p key={i}>{item.message}</p>)}
    </div>
  );
}