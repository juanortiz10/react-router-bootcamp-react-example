import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("routes/layout.tsx", [
        index("routes/home.tsx"),
        route("pokemon-detail/:id", "routes/pokemon-detail.tsx"),
        route("login", "routes/auth/login.tsx"),
        route("sign-up", "routes/auth/sign-up.tsx")
    ])
] satisfies RouteConfig;
