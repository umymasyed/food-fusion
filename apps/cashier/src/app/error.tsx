"use client";
export default function ErrorBoundary({ reset }: { reset: () => void }) {
  return (
    <section role="alert">
      <h1>Unable to open this screen</h1>
      <button onClick={reset}>Try again</button>
    </section>
  );
}
