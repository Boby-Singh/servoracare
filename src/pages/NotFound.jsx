
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold text-blue-900">404</h1>

      <h2 className="mt-4 text-2xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-gray-600">
        Sorry, the page you are looking for does not exist or may have moved.
        Visit ServoraCare to explore our home services in Gwalior.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
      >
        Back to Homepage
      </Link>
    </main>
  );
}

export default NotFound;
