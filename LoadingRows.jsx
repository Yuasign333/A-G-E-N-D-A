export function LoadingRows() {
  return (
    <div className="space-y-3 pl-11">
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className="h-[5.25rem] animate-pulse rounded-[20px] border border-border bg-card"
        />
      ))}
    </div>
  );
}
