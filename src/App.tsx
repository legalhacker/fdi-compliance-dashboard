import { RoleProvider } from './context/RoleContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';

function App() {
  return (
    <RoleProvider>
      <DashboardLayout>
        <Dashboard />
      </DashboardLayout>
    </RoleProvider>
  );
}

export default App;
