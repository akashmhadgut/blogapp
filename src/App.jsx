import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Header from './assets/components/Header';
import Htmlblog from './assets/components/Htmlblog';
import Javascriptblog from './assets/components/Javascriptblog';
import Blogdet from './assets/components/Blogdet';
import Blogs from './assets/components/Blogs';
import Cssblog from './assets/components/Cssblog';
import Reactblog from './assets/components/reactblog';
// import Reactbl from './assets/components/Reactbl'; // if you create this later

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Blogs />} />
          <Route path="/html" element={<Htmlblog />} />
          <Route path="/css" element={<Cssblog />} />
          <Route path="/js" element={<Javascriptblog />} />
          <Route path="/react" element={<Reactblog />} />
          <Route path="/det" element={<Blogdet />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
