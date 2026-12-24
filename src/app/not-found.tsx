import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-red-600">
        404 • Page Not Found
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Page Could Not Be Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">
        The route you requested does not exist. Return to the Maurya Technical campus
        portal to explore programs and placements.
      </p>
      <div className="mt-6">
        <Button href="/" size="md">
          Back to Homepage
        </Button>
      </div>
    </main>
  );
}
