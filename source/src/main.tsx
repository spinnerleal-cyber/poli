import React from "react";
import {createRoot} from "react-dom/client";
import Home from "./Home";
import Admin from "./Admin";
import "./style.css";
createRoot(document.getElementById("root")!).render(location.pathname.includes("/painel")?<Admin/>:<Home/>)
