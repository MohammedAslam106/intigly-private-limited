import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import Collections from "./pages/Collections"
import {
  QueryClientProvider,
  QueryClient
} from '@tanstack/react-query'
import Header from "./components/Header"
import CollectionContextProvider from "./context/CollectionContext"


function App() {
  const clinet = new QueryClient()
  return (
    <CollectionContextProvider>
      <QueryClientProvider client={clinet}>
        <Routes>
          <Route index element={
            <>
              <Header/>
              <Home/>
            </>
            } />

          <Route path="/collections" element={
            <>
              <Header/>
              <Collections/>
            </>
            } />
        </Routes>
      </QueryClientProvider>
    </CollectionContextProvider>
  )
}

export default App
