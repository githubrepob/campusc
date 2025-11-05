import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import Communities from "./pages/communities/AllCommunicatiesPage";
import Hackathon from "./pages/Hackathon/Hub";
import Opportunities from "./pages/Opportunities/Opportunities";
import Study from "./pages/Study/Study";
import Events from "./pages/Events/Events";
import Games from "./pages/Games/Games";
import TechHelp from "./pages/TechHelp/TechHelp";
import Forum from "./pages/Forum/Forum";
import ProfilePage from "./pages/profilePage/Profile";
import Landing from "./pages/Landing/LandingPage";
import Login from "./pages/auth/Auth";        // ✅ Add this
import Register from "./pages/auth/Register";  // ✅ Add this
import AuthRoute from "./utils/AuthRoute";
import PrivateRoute from "./utils/PrivateRoute";
import Error from "./pages/Error/ErrorPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={
            <AuthRoute>
              <Login />
            </AuthRoute>
          }
        />
        <Route
          path="/register"
          element={
            <AuthRoute>
              <Register />
            </AuthRoute>
          }
        />

        {/* Private Routes (Logged-in users only) */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/communities"
          element={
            <PrivateRoute>
              <Communities />
            </PrivateRoute>
          }
        />
        <Route
          path="/hackathons"
          element={
            <PrivateRoute>
              <Hackathon />
            </PrivateRoute>
          }
        />
        <Route
          path="/opportunities"
          element={
            <PrivateRoute>
              <Opportunities />
            </PrivateRoute>
          }
        />
        <Route
          path="/study"
          element={
            <PrivateRoute>
              <Study />
            </PrivateRoute>
          }
        />
        <Route
          path="/events"
          element={
            <PrivateRoute>
              <Events />
            </PrivateRoute>
          }
        />
        <Route
          path="/games"
          element={
            <PrivateRoute>
              <Games />
            </PrivateRoute>
          }
        />
        <Route
          path="/tech-help"
          element={
            <PrivateRoute>
              <TechHelp />
            </PrivateRoute>
          }
        />
        <Route
          path="/forum"
          element={
            <PrivateRoute>
              <Forum />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          }
        />

        {/* Error */}
        <Route path="*" element={<Error />} />
      </Routes>
    </Router>
  );
}

export default App;
