import React from "react";
import { RotateCcw, Home } from "lucide-react";

export default class RouteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error) {
    const msg = error?.message || "";
    const isChunkError =
      msg.includes("Failed to fetch dynamically imported module") ||
      msg.includes("Importing a module script failed") ||
      error?.name === "ChunkLoadError";

    return { hasError: true, isChunkError };
  }

  componentDidCatch(error, info) {
    // Swap for your error tracker later if needed
    console.error("Route error:", error, info);
  }

  handleRetry = () => {
    if (this.state.isChunkError) {
      window.location.reload();
      return;
    }
    this.setState({ hasError: false, isChunkError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { isChunkError } = this.state;

    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 font-Quicksand text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-base font-semibold tracking-tight">
            {isChunkError ? "Page failed to load" : "Something went wrong"}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            {isChunkError
              ? "A new version may be available or your connection dropped. Reload to try again."
              : "An unexpected error occurred while rendering this page."}
          </p>

          <div className="mt-5 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-zinc-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isChunkError ? "Reload page" : "Try again"}
            </button>

            <a
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-200 px-4 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Home className="h-3.5 w-3.5" />
              Home
            </a>
          </div>
        </div>
      </div>
    );
  }
}