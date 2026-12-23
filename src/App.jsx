import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// กลุ่มหน้า Home
import Home from "./pages/Home/Home";
import PrList from "./pages/Home/PrList";
import DownLoad from "./pages/Home/Download";
import Links from "./pages/Home/AllLinks";
import Complaints from "./pages/Complaints";
import ServicesDirectory from "./pages/ServicesDirectory";

// กลุ่มหน้า News
import News from "./pages/News/News";
import NewsDetails from "./pages/News/NewsDetails";

// กลุ่มหน้า Organization & Info
import Authority from "./pages/Authority";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Organization from "./pages/Organization";
import Executives from "./pages/Organization/Executives";
import Council from "./pages/Organization/Council";
import Departments from "./pages/Organization/Departments";
import Strategy from "./pages/Organization/Strategy";

// กลุ่มหน้า Webboard
import Webboard from "./pages/Webboard/Webboard";
import NewPost from "./pages/Webboard/NewPost";
import PostDetails from "./pages/Webboard/PostDetails";

// กลุ่มหน้า Tourism
import Tourism from "./pages/Tourism/Tourism";
import TourismDetails from "./pages/Tourism/TourismDetails";

// กลุ่มหน้า Dashboard
import Dashboard from "./pages/Dashboard/Dashboard";
import DashboardDetails from "./pages/Dashboard/DashboardDetails";

// กลุ่มหน้า Login & Admin CMS
import Login from "./pages/Auth/Login";
import AdminDashboard from "./pages/Admin/AdminDashboard";

function AppLayout() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen">
      {!isAdminPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pr" element={<PrList />} />
        <Route path="/downloads" element={<DownLoad />} />
        <Route path="/link" element={<Links />} />
        <Route path="/links" element={<Links />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/services-directory" element={<ServicesDirectory />} />

        {/* Routes ของ News */}
        <Route path="/news" element={<News />} />
        <Route path="/news/:id" element={<NewsDetails />} />

        {/* Routes ของ Organization */}
        <Route path="/authority" element={<Authority />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/organization" element={<Organization />} />
        <Route path="/organization/executives" element={<Executives />} />
        <Route path="/organization/departments" element={<Departments />} />
        <Route path="/organization/council" element={<Council />} />
        <Route path="/organization/strategy" element={<Strategy />} />

        {/* Routes ของ Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/:year" element={<DashboardDetails />} />

        {/* Routes ของ Tourism */}
        <Route path="/tourism" element={<Tourism />} />
        <Route path="/tourism/:id" element={<TourismDetails />} />

        {/* Routes ของ Webboard */}
        <Route path="/webboard" element={<Webboard />} />
        <Route path="/webboard/new" element={<NewPost />} />
        <Route path="/webboard/:id" element={<PostDetails />} />

        {/* Routes ของ Auth & Admin CMS */}
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

      {!isAdminPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;