import "./styles/style.css";
import './styles/buttons.css';
import { createApp } from "./app.js";
import { initUI } from "./ui/ui.js";
import { initStorage } from "./core/storage.js";


const todoApp = createApp();
initUI(todoApp);
initStorage(todoApp);