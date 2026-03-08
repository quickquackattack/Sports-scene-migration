interface Props {
  title: string;
  message?: string;
}

export default function EmptyState({ title, message }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 flex items-center justify-center text-2xl">
        📭
      </div>
      <h3 className="text-lg font-bold text-gray-700 mb-1">{title}</h3>
      {message && <p className="text-sm text-gray-500 max-w-xs">{message}</p>}
    </div>
  );
}
