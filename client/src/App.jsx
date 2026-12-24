import './App.css';
import { lazy, Suspense } from 'react';

const Header = lazy(() => import('./layout/header/Header').then(module => ({ default: module.Header })));
const Footer = lazy(() => import('./layout/footer/Footer').then(module => ({ default: module.Footer })));
function App() {
  return (
    <Suspense fallback="Loading...">
      <Header className="text-success" />
      <main>

      </main>
      <Footer />
    </Suspense>
  )
}

export default App
