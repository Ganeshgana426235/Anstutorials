import { useState, useEffect, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import StudentForm from './components/StudentForm';
import TutorForm from './components/TutorForm';

type Page = 'landing' | 'student' | 'tutor';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  // Function to return to landing
  const handleBack = useCallback(() => {
    setCurrentPage('landing');
  }, []);

  // Handle Browser/Mobile Back Button
  useEffect(() => {
    const handlePopState = () => {
      // When back is pressed, reset state to landing
      setCurrentPage('landing');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectRole = (role: 'student' | 'tutor') => {
    // Push a new state so the back button has somewhere to go
    window.history.pushState({ page: role }, '');
    setCurrentPage(role);
  };

  const onManualBack = () => {
    // If user clicks the UI "Back" button, go back in history
    // which will trigger the popstate listener above
    window.history.back();
  };

  return (
    <>
      {currentPage === 'landing' && <LandingPage onSelectRole={handleSelectRole} />}
      {currentPage === 'student' && <StudentForm onBack={onManualBack} />}
      {currentPage === 'tutor' && <TutorForm onBack={onManualBack} />}
    </>
  );
}

export default App;