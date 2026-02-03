import { BrowserRouter as Router } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import client from './apollo/client';
import { AuthProvider } from './context/AuthProvider';
import AppRoutes from './routes';

function App() {
  return (
    <ApolloProvider client={client}>
      <Router>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </Router>
    </ApolloProvider>
  );
}

export default App; 