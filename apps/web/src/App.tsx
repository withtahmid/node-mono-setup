import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import "./App.css";
import Hello from "./pages/Hello";
import RootStore from "./store/RootStore";
import { StoreProvider } from "./store/StoreContext";
import { trpc, trpcClient } from "./trpc";

const App = () => {
    const [client] = useState(() => trpcClient);
    const [queryClient] = useState(() => new QueryClient());
    const store = useMemo(() => {
        return new RootStore();
    }, []);

    return (
        <trpc.Provider client={client} queryClient={queryClient}>
            <QueryClientProvider client={queryClient}>
                <StoreProvider store={store}></StoreProvider>
                <Hello />
            </QueryClientProvider>
        </trpc.Provider>
    );
};

export default App;
