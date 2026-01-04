import { useState } from 'react';
import LandingPage from './components/LandingPage';
import StudentForm from './components/StudentForm';
import TutorForm from './components/TutorForm';

type Page = 'landing' | 'student' | 'tutor';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  const handleSelectRole = (role: 'student' | 'tutor') => {
    setCurrentPage(role);
  };

  const handleBack = () => {
    setCurrentPage('landing');
  };

  return (
    <>
      {currentPage === 'landing' && <LandingPage onSelectRole={handleSelectRole} />}
      {currentPage === 'student' && <StudentForm onBack={handleBack} />}
      {currentPage === 'tutor' && <TutorForm onBack={handleBack} />}
    </>
  );
}

export default App;
