export default function AppSkeleton() {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-8">
      <div className="mx-auto h-14 w-[min(1120px,100%)] animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800/70" />
      <div className="mx-auto mt-10 grid w-[min(1120px,100%)] gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="h-8 w-40 animate-pulse rounded-lg bg-slate-200/80 dark:bg-slate-800/70" />
          <div className="h-14 w-3/4 animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800/70" />
          <div className="h-14 w-2/3 animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800/70" />
          <div className="h-4 w-full animate-pulse rounded bg-slate-200/70 dark:bg-slate-800/70" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200/70 dark:bg-slate-800/70" />
        </div>
        <div className="h-[360px] animate-pulse rounded-3xl bg-slate-200/80 dark:bg-slate-800/70" />
      </div>
    </div>
  );
}
