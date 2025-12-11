import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import { DataProvider } from './context/DataContext';
import './App.css';

function App() {
    return (
        <DataProvider>
            <div className="App">
                <header className="App-header">
                    <h1>Analytics Dashboard</h1>
                </header>
                <Dashboard />
            </div>
        </DataProvider>
    );
}

export default App;

