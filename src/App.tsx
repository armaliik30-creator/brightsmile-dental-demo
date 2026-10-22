import { RouterProvider, useRouter } from '@/router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import ServicesPage from '@/pages/ServicesPage';
import DentistsPage from '@/pages/DentistsPage';
import ClinicInfoPage from '@/pages/ClinicInfoPage';
import AIReceptionistPage from '@/pages/AIReceptionistPage';

function Pages() {
  const { page } = useRouter();

  switch (page) {
    case 'home':
      return <HomePage />;
    case 'services':
      return <ServicesPage />;
    case 'dentists':
      return <DentistsPage />;
    case 'clinic-info':
      return <ClinicInfoPage />;
    case 'ai-receptionist':
      return <AIReceptionistPage />;
    default:
      return <HomePage />;
  }
}

function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <Pages />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}

export default App;
