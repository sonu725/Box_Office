import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Page/Home';
import Stared from './Page/Stared';
import MainLayout from './Component/MainLayout';
import Show from './Page/Show';
function App() {
  return (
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
  );
}

export default App;
