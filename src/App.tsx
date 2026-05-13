import { BrowserRouter, Link } from "react-router";
import { Router } from "@app/Router";
import { routes } from "@app/Router/routes";

export function App() {

  return (
    <BrowserRouter>
      <Link to="/">Home</Link>
      <Link to={routes.register}>Register</Link>
      <Router />
    </BrowserRouter>
  )
}
