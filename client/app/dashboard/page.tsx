'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardLayout from '@/components/DashboardLayout';
import ProfileSection from '@/components/ProfileSection';
import TasksSection from '@/components/TasksSection';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'tasks'>('tasks');

  return (
    <ProtectedRoute>
      <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
        {activeTab === 'profile' ? <ProfileSection /> : <TasksSection />}
      </DashboardLayout>
    </ProtectedRoute>
  );
}

