import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Treatments from './pages/Treatments';
import TreatmentDetail from './pages/TreatmentDetail';
import Experts from './pages/Experts';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Media from './pages/Media';
import Faq from './pages/Faq';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';
import { routes } from './routes';

const pages = {
  '/': <Home />,
  '/about': <About />,
  '/treatments': <Treatments />,
  '/experts': <Experts />,
  '/gallery': <Gallery />,
  '/blog': <Blog />,
  '/media': <Media />,
  '/faq': <Faq />,
  '/contact': <Contact />,
  '/terms': <Legal doc="terms" />,
  '/privacy': <Legal doc="privacy" />,
};

const elementFor = (path) =>
  path.startsWith('/treatments/') ? <TreatmentDetail slug={path.split('/')[2]} /> : pages[path];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {routes.map((r) => (
            <Route key={r.path} path={r.path} element={elementFor(r.path)} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
