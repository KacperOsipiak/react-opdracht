import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/animal/:id" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
