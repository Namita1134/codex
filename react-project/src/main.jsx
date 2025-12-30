import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import './bootstrap.min.css'
import ContextAPI from './context/ContextAPI.jsx'
import { Provider } from 'react-redux'
import bookrow from '../reduc/store.js'
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from '@stripe/react-stripe-js'


const stripePromise = loadStripe("pk_test_51STzQe3Q0aAMPhuO6HWo7QR0WGs3TXfKwem3k1Xe3vKIKACbSYsLxb2e2hwzN5i92xerM4PfcGaPAsuamtXmfYaR00TO2QqeVK");




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>

    <ContextAPI>
     <Provider store={bookrow}>
       <Elements stripe={stripePromise}>
    <App />
  </Elements></Provider>
    </ContextAPI>
    </BrowserRouter>

  </StrictMode>,
)
