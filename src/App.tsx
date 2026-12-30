import { Link, Route, Routes } from 'react-router';
import { UiPage } from './pages/UiPage/UiPage';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Link to="/ui">UI components</Link>} />
      <Route path="/ui" element={<UiPage />} />
    </Routes>
  );
}
