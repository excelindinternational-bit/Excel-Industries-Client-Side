import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold text-neutral-900">Page not found</h1>
      <p className="mt-2 text-neutral-600">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="mt-5 font-semibold text-brand hover:underline">
        Go to home
      </Link>
    </main>
  );
}

export default NotFound;
