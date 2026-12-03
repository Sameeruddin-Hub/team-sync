import React from 'react'
import { useEmployee } from '../../hooks/useEmployee'

import EmployeeStats from '../components/employees/EmployeeStats';
import EmployeeHeader from '../components/employees/EmployeeHeader';
import SearchFilterBar from '../components/employees/SearchFilterBar';
import EmployeeTable from '../components/employees/EmployeeTable';
import Pagination from '../components/employees/Pagination';
import { Outlet } from 'react-router';

const Employee = () => {
    let { data, isPending, handlePageChange, isFetching, filters, handleSearchFilters } = useEmployee()
    if (isPending) return <h1 className='text-[var(--text-primary)]'>Loading....</h1>
    return (
        <div className="min-h-screen bg-[var(--bg-main)] p-8">
            <div className=" mx-auto">
                <Outlet />
                {/* HEADER */}
                <EmployeeHeader />

                {/* STATS */}
                <EmployeeStats employees={data?.employees} />

                {/* TABLE SECTION */}
                <div className="mt-8 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-3xl overflow-hidden">
                    <SearchFilterBar
                        filters={filters}
                        handleSearchFilters={handleSearchFilters}
                    />

                    {isFetching && <h1>Loading next page data</h1>}

                    <EmployeeTable employees={data?.employees} />

                    <Pagination
                        pagination={data?.pagination}
                        onPageChange={handlePageChange}
                    />
                </div>
            </div>
        </div>
    )
}

export default Employee