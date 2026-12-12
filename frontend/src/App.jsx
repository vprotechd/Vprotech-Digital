
import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from 'react-hot-toast'; 
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Register from "./pages/Register";
import CustomCursor from "./components/CustomCursor";
import Blogs from "./pages/Blogs";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AddBlog from "./pages/AddBlog";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { TeamProvider } from './context/TeamContext';
import BlogDetail from "./pages/BlogDetail";
import ScrollToTop from './components/ScrollToTop';
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerificationRequired from "./components/VerificationRequired";
import Loader from "./components/SplashScreen";
import WebDevelopment from './pages/WebDevelopment';
import AndroidDevelopment from './pages/AndroidDevelopment';
import DigitalMarketing from './pages/DigitalMarketing';
import LogoDesigning from './pages/LogoDesigning';
import WebsiteDesign from './pages/WebsiteDesign';
import InteriorDesigning from './pages/InteriorDesigning';
import TeamForm from './pages/admin/TeamForm';
import TeamSection from './components/TeamSection';
import AdminTeamManagement from './pages/admin/AdminTeamManagement'; 
import { Helmet } from "react-helmet-async";
import AdminJobs from './pages/admin/AdminJobs';
import ApplyJob from './pages/ApplyJob';
import Services from "./pages/Services";
import DigitalGrowth from "./pages/DigitalGrowth";
import Innovation from "./pages/Innovation";
import SmartStrategy from "./pages/SmartStrategy";
import TrustedTechnology from "./pages/TrustedTechnology";
import CoursesPage from "./pages/CoursesPage";
import AdminOffers from "./pages/admin/AdminOffers";

import InternshipPrograms from "./pages/internship/InternshipPrograms";
import InternshipDetails from "./pages/internship/InternshipDetails";
import InternshipTest from "./pages/internship/InternshipTest";
import AdminTests from "./pages/admin/AdminTests";
import CreateTest from "./pages/admin/CreateTest";
import TestResult from "./pages/internship/TestResult";
import AdminTestDetails from "./pages/admin/AdminTestDetails";
import EditTest from "./pages/admin/EditTest";
import AdminTestAttempts from "./pages/admin/AdminTestAttempts";
import AdminTestAttemptDetails from "./pages/admin/AdminTestAttemptDetails";
import AdmissionManagement from "./pages/admin/AdmissionManagement";
import AdmissionForm from "./pages/AdmissionForm";

import RecordManagement from "./pages/admin/RecordManagement";

import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import Verification from "./pages/Verification";

import Portfolio from "./pages/Portfolio";
import PortfolioCard from "./components/PortfolioCard";
import StudentVerification from "./pages/verification/StudentVerification";
import EmployeeVerification from "./pages/verification/EmployeeVerification";
import WhatsAppButton from "./components/WhatsAppButton";
import CallButton from "./components/CallButton";
import TopBar from "./components/TopBar";


function App() {
 const [loading, setLoading] = useState(true);
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // if (loading) {
  //   return <Loader />
  // }

  return (
    <AuthProvider>
      <TeamProvider>
        <ScrollToTop />

  <Helmet>
        <meta name="description" content="VProTech Digital builds fast, accessible web and mobile apps to help businesses scale with purpose through innovation and sustainability." />
        <meta name="theme-color" content="#4F46E5" />
 <title>VProTech Digital - Web & Mobile App Development</title>

      </Helmet>
        <Navbar />
        <CustomCursor />
{/*         
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
              padding: '16px',
              borderRadius: '8px',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4F46E5',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
  */}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/verify-email/:token" element={<VerifyEmail />} />
          <Route path="/verification-required" element={<VerificationRequired />} />
          <Route path="/webdevelopment" element={<WebDevelopment />} />
          <Route path="/mobile-apps" element={<AndroidDevelopment />} />
          <Route path="/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/logo-designing" element={<LogoDesigning />} />
          <Route path="/website-design" element={<WebsiteDesign />} />
          <Route path="/interior-designing" element={<InteriorDesigning />} />
          <Route path="/apply/:id" element={<ApplyJob />} />
          <Route path="/services" element={<Services />} />
          <Route path="/studentverification" element={<StudentVerification />} />
          <Route path="/employeeverification" element={<EmployeeVerification />} />
          <Route path="/verification" element={<Verification />} />



          <Route path="/internship" element={<InternshipPrograms />} />
          <Route path="/internship/:id" element={<InternshipDetails />} />
          <Route
            path="/internship/:id/test"
            element={<InternshipTest />}
          />

<Route
  path="/internship/:id/test/result/:attemptId"
  element={<TestResult />}
/>


<Route path="/portfolio" element={<Portfolio />} />


{/* Legal Pages */}
<Route
  path="/privacy-policy"
  element={<PrivacyPolicy />}
/>

<Route
  path="/terms-and-conditions"
  element={<TermsConditions />}
/>


<Route
  path="/admin/tests/edit/:id"
  element={
    <ProtectedRoute adminOnly>
      <EditTest />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/tests/:id"
  element={
    <ProtectedRoute adminOnly>
      <AdminTestDetails />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/test-attempts"
  element={
    <ProtectedRoute adminOnly>
      <AdminTestAttempts />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/test-attempts/:attemptId"
  element={
    <ProtectedRoute adminOnly>
      <AdminTestAttemptDetails />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/admissions"
  element={
    <ProtectedRoute adminOnly>
      <AdmissionManagement />
    </ProtectedRoute>
  }
/>


<Route
  path="/admission-form"
  element={<AdmissionForm />}
/>


{/* STUDENT MANAGEMENT */}

<Route
  path="/admin/students"
  element={
    <ProtectedRoute adminOnly>
      <RecordManagement type="students" />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/students/add"
  element={
    <ProtectedRoute adminOnly>
      <RecordManagement type="students" />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/students/edit/:id"
  element={
    <ProtectedRoute adminOnly>
      <RecordManagement type="students" />
    </ProtectedRoute>
  }
/>

{/* EMPLOYEE MANAGEMENT */}

<Route
  path="/admin/employees"
  element={
    <ProtectedRoute adminOnly>
      <RecordManagement type="employees" />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/employees/add"
  element={
    <ProtectedRoute adminOnly>
      <RecordManagement type="employees" />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/employees/edit/:id"
  element={
    <ProtectedRoute adminOnly>
      <RecordManagement type="employees" />
    </ProtectedRoute>
  }
/>



                    <Route
  path="/digital-growth"
  element={<DigitalGrowth />}
/>

<Route
  path="/innovation"
  element={<Innovation />}
/>

<Route
  path="/smart-strategy"
  element={<SmartStrategy />}
/>
        <Route
  path="/trusted-technology"
  element={<TrustedTechnology />}
/>


<Route path="/courses" element={<CoursesPage />} />




          {/* Admin Routes - Protected */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/add-blog" 
            element={
              <ProtectedRoute adminOnly>
                <AddBlog />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/edit-blog/:id" 
            element={
              <ProtectedRoute adminOnly>
                <AddBlog />
              </ProtectedRoute>
            } 
          />

<Route 
  path="/admin/team" 
  element={
    <ProtectedRoute adminOnly>
      <AdminTeamManagement />
    </ProtectedRoute>
  } 
/>

          <Route 
            path="/admin/team/create" 
            element={
              <ProtectedRoute adminOnly>
                <TeamForm />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/team/edit/:id" 
            element={
              <ProtectedRoute adminOnly>
                <TeamForm />
              </ProtectedRoute>
            } 
          />

     <Route 
  path="/admin/jobs" 
  element={
    <ProtectedRoute adminOnly>
      <AdminJobs />
    </ProtectedRoute>
  } 
/>

<Route
  path="/admin/offers"
  element={
    <ProtectedRoute adminOnly>
      <AdminOffers />
    </ProtectedRoute>
  }
/>

<Route 
  path="/admin/jobs" 
  element={
    <ProtectedRoute adminOnly>
      <AdminJobs />
    </ProtectedRoute>
  } 
/>
<Route
  path="/admin/tests"
  element={
    <ProtectedRoute adminOnly>
      <AdminTests />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/tests/create"
  element={
    <ProtectedRoute adminOnly>
      <CreateTest />
    </ProtectedRoute>
  }
/>
        </Routes>
       <CallButton />
     <WhatsAppButton />



      {!isAdminPage && <Footer />}
      </TeamProvider>
    </AuthProvider>
  );
}

export default App;