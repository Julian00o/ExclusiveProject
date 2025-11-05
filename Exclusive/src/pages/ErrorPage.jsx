import React from "react";
import { useRouteError } from "react-router-dom";

function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Oops! Something went wrong</h1>
      <p>{error?.statusText || error?.message || "Unknown error"}</p>
      <a href="/" style={{ color: "blue" }}>Go back home</a>
    </div>
  );
}

export default ErrorPage;
