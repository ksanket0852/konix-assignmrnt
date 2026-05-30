'use strict';

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import DashboardCard from '../components/tax-loss/DashboardCard';
import HoldingsTable, { Holding } from '../components/tax-loss/HoldingsTable';

interface GainsSummary {
  profits: number;
  losses: number;
}

interface CapitalGains {
  stcg: GainsSummary;
  ltcg: GainsSummary;
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [preGains, setPreGains] = useState<CapitalGains | null>(null);
  const [selectedCoins, setSelectedCoins] = useState<Set<string>>(new Set());

  // Fetch initial data
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [holdingsRes, gainsRes] = await Promise.all([
        fetch('/api/holdings'),
        fetch('/api/capital-gains'),
      ]);

      if (!holdingsRes.ok || !gainsRes.ok) {
        throw new Error('Failed to retrieve data from API endpoints.');
      }

      const holdingsData = await holdingsRes.json();
      const gainsData = await gainsRes.json();

      setHoldings(holdingsData);
      setPreGains(gainsData.capitalGains);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred while fetching dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Selection toggle handler
  const handleToggleSelect = useCallback((coinSymbol: string) => {
    setSelectedCoins((prev) => {
      const next = new Set(prev);
      if (next.has(coinSymbol)) {
        next.delete(coinSymbol);
      } else {
        next.add(coinSymbol);
      }
      return next;
    });
  }, []);

  // Select/Deselect All handler
  const handleToggleSelectAll = useCallback((checked: boolean) => {
    if (checked) {
      const allSymbols = holdings.map((h) => h.coin);
      setSelectedCoins(new Set(allSymbols));
    } else {
      setSelectedCoins(new Set());
    }
  }, [holdings]);

  // Simulated After Harvesting Gains calculation
  const postGains = React.useMemo(() => {
    if (!preGains) return null;

    // Start with a clone of initial pre-harvest gains
    const simulated: CapitalGains = {
      stcg: { ...preGains.stcg },
      ltcg: { ...preGains.ltcg },
    };

    // Calculate updates based on selected assets
    holdings.forEach((h) => {
      if (selectedCoins.has(h.coin)) {
        // Handle Short-Term Capital Gains changes
        const stcgGain = h.stcg.gain;
        if (stcgGain > 0) {
          simulated.stcg.profits += stcgGain;
        } else if (stcgGain < 0) {
          simulated.stcg.losses += Math.abs(stcgGain);
        }

        // Handle Long-Term Capital Gains changes
        const ltcgGain = h.ltcg.gain;
        if (ltcgGain > 0) {
          simulated.ltcg.profits += ltcgGain;
        } else if (ltcgGain < 0) {
          simulated.ltcg.losses += Math.abs(ltcgGain);
        }
      }
    });

    return simulated;
  }, [preGains, holdings, selectedCoins]);

  // Calculate Savings
  const savings = React.useMemo(() => {
    if (!preGains || !postGains) return 0;

    const preRealised = (preGains.stcg.profits - preGains.stcg.losses) + 
                         (preGains.ltcg.profits - preGains.ltcg.losses);
                         
    const postRealised = (postGains.stcg.profits - postGains.stcg.losses) + 
                          (postGains.ltcg.profits - postGains.ltcg.losses);

    // Show savings message only if Pre Realised > Post Realised
    if (preRealised > postRealised) {
      return preRealised - postRealised;
    }
    return 0;
  }, [preGains, postGains]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p className="pulse-animation">Synchronizing portfolio transactions...</p>
      </div>
    );
  }

  if (error || !preGains || !postGains) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2 className="error-title">Unable to Load Dashboard</h2>
        <p className="error-message">{error || 'An error occurred during calculation setup.'}</p>
        <button className="retry-btn" onClick={fetchData}>
          Retry Fetching Data
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Top Header */}
      <header className="dashboard-header">
        <div>
          <div className="logo-container">
            <div className="logo-icon">K</div>
            <div>
              <h1 className="logo-text">KoinX</h1>
              <div className="logo-sub">Tax Portal</div>
            </div>
          </div>
        </div>
        <div className="status-badge">
          <span className="status-indicator"></span>
          Live Mock Environment
        </div>
      </header>

      {/* Main Grid: Pre and Post Harvesting Cards */}
      <section className="cards-grid">
        <DashboardCard type="pre" data={preGains} />
        <DashboardCard type="post" data={postGains} savings={savings} />
      </section>

      {/* Holdings Section */}
      <section style={{ marginTop: '2.5rem' }}>
        <HoldingsTable
          holdings={holdings}
          selectedCoins={selectedCoins}
          onToggleSelect={handleToggleSelect}
          onToggleSelectAll={handleToggleSelectAll}
        />
      </section>
    </div>
  );
}
