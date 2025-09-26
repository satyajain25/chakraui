import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './Views/Layouts/index';
import { DashboardPage, Analytics,UserPage,Calender,ProfilePage,Login,Registration } from './Views/Pages/index'; 
function App() {
  return (
    <Router> 
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="user" element={<UserPage />} />
          <Route path="calendar" element={<Calender />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Registration />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
