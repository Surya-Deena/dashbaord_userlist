import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Filter, AlertCircle, RefreshCw } from 'lucide-react';
import { useUsers } from '../hooks';
import { debounce } from '../utils';

const SkeletonRow = () => (
  <tr className="border-b border-gray-50 last:border-0">
    <td className="py-4">
      <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
    </td>
    <td className="py-4">
      <div className="h-4 bg-gray-200 rounded animate-pulse w-44"></div>
    </td>
    <td className="py-4">
      <div className="h-4 bg-gray-200 rounded animate-pulse w-28"></div>
    </td>
    <td className="py-4">
      <div className="h-6 bg-gray-200 rounded-full animate-pulse w-20"></div>
    </td>
  </tr>
);

const TableSkeleton = () => (
  <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
    <div className="h-6 bg-gray-200 rounded animate-pulse w-40 mb-4"></div>

    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <div className="flex-1 h-11 bg-gray-200 rounded-xl animate-pulse"></div>
      <div className="h-11 w-full sm:w-48 bg-gray-200 rounded-xl animate-pulse"></div>
      <div className="h-11 w-full sm:w-28 bg-gray-200 rounded-xl animate-pulse"></div>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full min-w-[500px]">
        <thead>
          <tr className="text-left text-xs text-gray-500 border-b border-gray-100">
            <th className="pb-3 font-medium">Name</th>
            <th className="pb-3 font-medium">Email</th>
            <th className="pb-3 font-medium">Company</th>
            <th className="pb-3 font-medium">City</th>
          </tr>
        </thead>
        <tbody>
          {[...Array(8)].map((_, index) => (
            <SkeletonRow key={index} />
          ))}
        </tbody>
      </table>
    </div>

    <div className="mt-4 pt-4 border-t border-gray-100">
      <div className="h-4 bg-gray-200 rounded animate-pulse w-36"></div>
    </div>
  </div>
);

const DEBOUNCE_DELAY = 300;

const UsersTable = () => {
  const { data: users, isLoading, isError, error, refetch } = useUsers();
  const [inputValue, setInputValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('none');
  const [selectedCity, setSelectedCity] = useState('all');

  const debouncedSetSearchTerm = useCallback(
    debounce((value) => {
      setSearchTerm(value);
    }, DEBOUNCE_DELAY),
    []
  );

  useEffect(() => {
    debouncedSetSearchTerm(inputValue);

    return () => {
      debouncedSetSearchTerm.cancel();
    };
  }, [inputValue, debouncedSetSearchTerm]);

  const handleSearchChange = (e) => {
    setInputValue(e.target.value);
  };

  const cities = useMemo(() => {
    if (!users) return [];
    const uniqueCities = users && users?.length > 0 ? [...new Set(users?.map(user => user.address.city))] : [];
    return uniqueCities.sort();
  }, [users]);

  const filteredAndSortedUsers = useMemo(() => {
    if (!users) return [];

    let result = users && users?.length > 0 ? [...users] : [];

    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(
        user =>
          user.name.toLowerCase().includes(lowerSearch) ||
          user.email.toLowerCase().includes(lowerSearch)
      );
    }

    if (selectedCity !== 'all') {
      result = result.filter(user => user.address.city === selectedCity);
    }

    if (sortOrder === 'asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [users, searchTerm, sortOrder, selectedCity]);

  const handleSort = () => {
    if (sortOrder === 'none') setSortOrder('asc');
    else if (sortOrder === 'asc') setSortOrder('desc');
    else setSortOrder('none');
  };

  const getSortIcon = () => {
    if (sortOrder === 'asc') return <ArrowUp size={16} />;
    if (sortOrder === 'desc') return <ArrowDown size={16} />;
    return <ArrowUpDown size={16} />;
  };

  if (isLoading) {
    return <TableSkeleton />;
  }

  if (isError) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <p className="text-gray-800 font-semibold mb-2">Failed to load users</p>
        <p className="text-gray-500 text-sm mb-4">{error?.message || 'An unexpected error occurred'}</p>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Users Directory</h2>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={inputValue}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full sm:w-48 pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm appearance-none bg-white cursor-pointer"
          >
            <option value="all">All Cities</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSort}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-medium transition-colors ${sortOrder !== 'none'
            ? 'border-indigo-500 bg-indigo-50 text-indigo-600'
            : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
        >
          {getSortIcon()}
          <span className="hidden sm:inline">
            {sortOrder === 'none' && 'Sort Name'}
            {sortOrder === 'asc' && 'A → Z'}
            {sortOrder === 'desc' && 'Z → A'}
          </span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr className="text-left text-xs text-gray-500 border-b border-gray-100">
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Email</th>
              <th className="pb-3 font-medium">Company</th>
              <th className="pb-3 font-medium">City</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedUsers && filteredAndSortedUsers?.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-gray-500">
                  No users found matching your criteria
                </td>
              </tr>
            ) : (
              filteredAndSortedUsers?.map((user) => (
                <tr key={user.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-sm text-gray-800 font-medium">{user.name}</td>
                  <td className="py-4 text-sm text-gray-600">{user.email.toLowerCase()}</td>
                  <td className="py-4 text-sm text-gray-600">{user.company.name}</td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full bg-indigo-100 text-indigo-600">
                      {user.address.city}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {filteredAndSortedUsers && filteredAndSortedUsers?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500">
          Showing {filteredAndSortedUsers.length} of {users?.length || 0} users
        </div>
      )}
    </div>
  );
};

export default UsersTable;
