import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import OrderPage from './components/OrderPage';
import LoginPage from './components/LoginPage';
import OrderPage from './components/OrderPage';

const App = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={LandingPage} />
        <Route path="/order/:productId" component={OrderPage} />
        <Route path="/login" component={LoginPage} />
        <Route path="/order-requests" component={OrderRequests} />
      </Switch>
    </Router>
  );
};

export default App;
