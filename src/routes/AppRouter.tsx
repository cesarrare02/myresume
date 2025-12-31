import { BrowserRouter, Routes, Route } from 'react-router';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';
import Skills from '../pages/Skills';
import MyJobs from '../pages/MyJobs';
import MyJobsMiddle from '../pages/MyJobsMiddle';
import BuildingThisSite from '../pages/BuildingThisSite';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/myjobs" element={<MyJobsMiddle />} />
        <Route path="/building-this-site" element={<BuildingThisSite />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
