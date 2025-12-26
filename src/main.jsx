import { createRoot } from "react-dom/client";
import "./index.css";
import AppRouter from "./Router/AppRouter.jsx";
import { Provider } from "react-redux";
import { store } from "./Store/Store.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <AppRouter />
      <ToastContainer />
    </QueryClientProvider>
  </Provider>
);
