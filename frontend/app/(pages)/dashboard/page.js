'use client';

import TodoDashboardFragment from '@/app/components/fragments/TodoDashboardFragment';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <TodoDashboardFragment />
    </div>
  );
}

