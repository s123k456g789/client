import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import PageHeader from './components/PageHeader'
import Home from './pages/Home'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import ContractorForm from './pages/ContractorForm'
import CustomerForm from './pages/CustomerForm'
import ContractorOffers from './pages/ContractorOffers'
import ConcreteRequests from './pages/ConcreteRequests'
import ContractorConcreteDetails from './pages/ContractorConcreteDetails'
import CustomerConcreteDetails from './pages/CustomerConcreteDetails'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <PageHeader />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/signup/contractor" element={<ContractorForm />} />
          <Route path="/signup/customer" element={<CustomerForm />} />
          <Route path="/contractor-details" element={<ContractorConcreteDetails />} />
          <Route path="/customer-details" element={<CustomerConcreteDetails />} />
          <Route path="/contractor-offers" element={<ContractorOffers />} />
          <Route path="/concrete-requests" element={<ConcreteRequests />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
