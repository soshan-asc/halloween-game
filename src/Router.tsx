import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import Home from './pages/Home';
import CluePage from './pages/CluePage';
import cluesData from './clues.json';

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/clue/:id"
          element={
            <CluePageWrapper />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

// Wrapper to fetch clue data
function CluePageWrapper() {
  const { id } = useParams();
  const clue = cluesData.clues.find(c => c.id === id);

  if (!clue) {
    // Return 404 if clue not found
    return <div>Page not found</div>; 
  }

  return <CluePage clue={clue} />; // clue is guaranteed to exist here
}

