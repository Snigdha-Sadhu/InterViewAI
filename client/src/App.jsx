
import {BrowserRouter,Routes,Route,Navigate} from'react-router-dom'

 import {AuthContext, AuthProvider} from'./context/AuthContext'
import Login from'./components/Auth/Login'
import Signup from'./components/Auth/Signup';
import { useContext } from 'react';
import InterviewPractice from './components/Interview/InterviewPractice';
import MockSession from './components/Mock/MockSession';
import MockReport from './components/Mock/MockReport';
import LandingPage from './components/LandingPage';
import DashBoard from './components/DashBoard';
import InterviewHistory from './components/Mock/InterviewHistory';


function PrivateRoute({children}){
  const {user}=useContext(AuthContext);
  return user? children :<Navigate to ="/login"/>
}
function AppRoutes(){
  


  return(
    
      <Routes>
        <Route path="/" element={<LandingPage/>}></Route>
          <Route path="/dashboard" element={
            <PrivateRoute>
            <DashBoard/>
            </PrivateRoute>
            }></Route>
           <Route path="/history" element={<PrivateRoute><InterviewHistory/></PrivateRoute>}></Route>
          <Route path="/login" element={<Login/>}></Route>
            <Route path="/signup" element={<Signup/>}></Route>
            <Route path="/mock" element={<PrivateRoute><MockSession/></PrivateRoute>}></Route>
            <Route path="/mockreport" element={<PrivateRoute><MockReport/></PrivateRoute>}></Route>
           <Route path="/question" element={
            <PrivateRoute>
             <InterviewPractice/> </PrivateRoute>}></Route>
      </Routes>
      
  )
}
function App() {
  return (
<BrowserRouter>
    <AuthProvider>
     
        <AppRoutes />
      
    </AuthProvider>
</BrowserRouter>
  
  );  
}

export default App;
