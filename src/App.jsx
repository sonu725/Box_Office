import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { GlobalTheme } from './theme';
import Home from './Page/Home';
import Stared from './Page/Stared';
import MainLayout from './Component/MainLayout';
import Show from './Page/Show';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GlobalTheme>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/Stared" element={<Stared />} />
            </Route>
            <Route path="/show/:showId" element={<Show />}></Route>
            <Route path="*" element={<div>Page is not found</div>} />
          </Routes>
        </BrowserRouter>
      </GlobalTheme>
    </QueryClientProvider>
  );
}

export default App;
