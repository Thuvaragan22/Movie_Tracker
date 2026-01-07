export default function MovieStats({ stats }) {
  return (
    <div className="mt-4 text-center text-sm">
      <p>Total Movies: {stats.total}</p>
      <p>Watched Movies: {stats.watched}</p>
    </div>
  );
}
