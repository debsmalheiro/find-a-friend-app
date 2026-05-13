import { Home } from "@views/pages/Home";
import { Register } from "@views/pages/Register";
import { Route, Routes } from "react-router";
import { routes } from "./routes";

export function Router() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path={routes.register} element={<Register />} />
        </Routes>
    )
}