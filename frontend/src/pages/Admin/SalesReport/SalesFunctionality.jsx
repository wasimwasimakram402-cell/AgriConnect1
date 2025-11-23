import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SalesReport from './SalesReport';
import './SalesFunctionality.css';

const AdminReports = () => {    

    const [salesData, setSalesData] = useState([]);
    const [weeklySales, setWeeklySales] = useState({});
    const [monthlySales, setMonthlySales] = useState({});
    const [annualSales, setAnnualSales] = useState({});
    const [totalSales, setTotalSales] = useState(0);
    const [filter, setFilter] = useState('weekly');

    useEffect(() => {
        // Define function inside useEffect to avoid hoisting issue
        const fetchOrdered = async () => {
            try {
                const res = await axios.get(`http://localhost:3001/sales`);
                const data = res.data;
                setSalesData(data.productsSold);
                setWeeklySales(data.salesSummary.weekly);
                setMonthlySales(data.salesSummary.monthly);
                setAnnualSales(data.salesSummary.annual);
                setTotalSales(data.totalSales);
                console.log(data.productsSold);
                console.log(data.salesSummary.weekly);
            } catch (error) {
                console.error('Error fetching sales data:', error);
            }
        };

        fetchOrdered();
    }, []);

    return (
        <div className="admin-reports">
            <header className="header">
                <h1>Sales Report</h1>
                <div className="filter-buttons">
                    <button onClick={() => setFilter('weekly')}>Weekly</button>
                    <button onClick={() => setFilter('monthly')}>Monthly</button>
                    <button onClick={() => setFilter('annual')}>Annual</button>
                </div>
            </header>
            <SalesReport 
                salesData={salesData}
                filter={filter} 
                weeklySales={weeklySales}
                monthlySales={monthlySales}
                annualSales={annualSales}
                total={totalSales}
            />
        </div>
    );
};

export default AdminReports;
