import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <div className="site-shell text-left">
        <h1 className="font-serif text-4xl">404</h1>
        <p className="mt-3 text-muted-foreground">This page does not exist.</p>
        <a href="/" className="text-link mt-6 inline-block">
          Return to the portfolio
        </a>
      </div>
    </div>
  );
};

export default NotFound;
