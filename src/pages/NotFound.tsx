import { useEffect } from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  useEffect(() => {
    document.title = "Page not found";
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 text-center">
      <div>
        <h1 className="font-display text-8xl text-primary">404</h1>
        <p className="mb-8 mt-4 text-lg text-muted-foreground">This page doesn't exist.</p>
        <Link to="/" className="btn-primary">
          Go to the home page
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
