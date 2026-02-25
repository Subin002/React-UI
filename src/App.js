import './App.css';
import Banner from './components/Banner';
import Footer from './components/Footer';
import LoanServices from './components/LoanServices';
import Navbar from './components/Navbar';
import Works from './components/Works';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Banner />
      <LoanServices />
      <Works />

      <Footer/>
    </div>
  );
}

export default App;
