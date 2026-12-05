export default function PlatformCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex h-[440px] flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-card dark:border-gray-700 dark:bg-gray-800">
      <div className="flex flex-1 flex-col px-6 pt-6 motion-safe:animate-pulse">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-[30px] w-[30px] rounded-lg bg-gray-200 dark:bg-gray-700" />
            <div className="h-7 w-24 rounded-md bg-gray-200 dark:bg-gray-700" />
          </div>
          <div className="h-6 w-20 rounded-full bg-gray-100 dark:bg-gray-700" />
        </div>
        <div className="space-y-2">
          {Array.from({ length: 10 }, (_, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="h-5 w-5 shrink-0 rounded bg-gray-200 dark:bg-gray-700" />
              <div className={`h-4 rounded bg-gray-100 dark:bg-gray-700 ${index % 3 === 0 ? 'w-3/4' : index % 3 === 1 ? 'w-full' : 'w-5/6'}`} />
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-gray-100 px-6 py-3 motion-safe:animate-pulse dark:border-gray-700">
        <div className="h-4 w-2/3 rounded bg-gray-100 dark:bg-gray-700" />
        <div className="h-4 w-12 rounded bg-gray-100 dark:bg-gray-700" />
      </div>
    </div>
  );
}
