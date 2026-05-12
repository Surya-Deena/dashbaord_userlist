import React, { useMemo } from 'react';
import UsersTable from '../components/UsersTable';

const UsersPage = () => {
  return useMemo(() => (
    <div className="space-y-6">
      <UsersTable />
    </div>
  ), []);
};

export default UsersPage;
