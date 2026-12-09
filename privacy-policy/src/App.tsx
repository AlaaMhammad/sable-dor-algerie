import { PrivacyPolicy } from './components/PrivacyPolicy';

export default function App() {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <div className="w-full max-w-[440px] mx-auto bg-[#0F0B1F] min-h-screen relative">
        <PrivacyPolicy onBack={handleBack} />
      </div>
    </div>
  );
}
