/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { BookingView } from './components/BookingView';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  const renderContent = () => {
    switch (activeTab) {
      case 'Home': return <HomeView setActiveTab={setActiveTab} />;
      case 'Services': return <ServicesView setActiveTab={setActiveTab} />;
      case 'Book': return <BookingView />;
      default: return <HomeView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface max-w-[480px] mx-auto relative">
      <TopAppBar />
      <main>
        {renderContent()}
      </main>
      <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

