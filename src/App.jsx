import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import './App.css'
import Navbar from './Pages/Navbar'
import Home from './Pages/Home'
import Watchlist from './Pages/Watchlist'
import { WatchListProvider } from './context/WatchListContext'

function App() {


  return (
      <WatchListProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </BrowserRouter>
      </WatchListProvider>
    


  )
}

export default App
