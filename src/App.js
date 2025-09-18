import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import DashboardUser from "./components/dashboards/DashboardUser";

//import PrivateRoute from "./routes/PrivateRoute";
//import { getRole } from "./services/authService";
import IndexPage from "./components/IndexPage";
import Register from "./components/Register";
import AddLead from "./components/AddLead";
import UserHeader from "./components/headers/UserHeader";
import ShowLeads from "./components/ShowLeads";
import EditLead from "./components/EditLead";
import AddCustomer from "./components/AddCustomer";
import DashboardAdmin from "./components/dashboards/DashboardAdmin";
import AdminHeader from "./components/headers/AdminHeader";
import ShowCustomers from "./components/ShowCustomers";
import EditCustomer from "./components/EditCustomer";
import ManageUsers from "./components/ManageUsers";
import AddUser from "./components/AddUser";
import EditUser from "./components/EditUser";
import ViewLeadAdmin from "./components/ViewLeadAdmin";
import ViewCustomerAdmin from "./components/ViewCustomerAdmin";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard-admin" element={
                          <div>
                            <AdminHeader/>
                              <DashboardAdmin/>
                            
                          </div>  
  }
/>

<Route
  path="/dashboard-user"
  element={
    
      <DashboardUser />
    
  }
/>
         <Route path="/" element={<IndexPage />} />   
         <Route path="/register" element={<Register/>}  />
         <Route path="/leads/add" element={<>
                                              <UserHeader/><AddLead/>
                                            </>}></Route>
         <Route path="/leads/" element={<>
                                            <ShowLeads/>
                                   </>}></Route>

         <Route path="/leads/edit/:id" element={<EditLead />} />
         <Route path="/customers/add" element={<><UserHeader/><AddCustomer/></>}/>
         <Route path="/customers/all-customer" element={<ShowCustomers/>}/>
         <Route path="/customers/edit/:id" element={<EditCustomer/>}/>
         <Route path="/users" element={<ManageUsers />} />
          <Route path="/users/add" element={<AddUser />} />
          <Route path="/users/edit/:id" element={<EditUser />} />
          <Route path="/leads/view-admin" element={<ViewLeadAdmin />} />
          <Route path="/customers/view-admin" element={<ViewCustomerAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;
