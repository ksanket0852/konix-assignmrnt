import React, { useState, useMemo } from 'react';

export interface Holding {
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: {
    balance: number;
    gain: number;
  };
  ltcg: {
    balance: number;
    gain: number;
  };
}

interface HoldingsTableProps {
  holdings: Holding[];
  selectedCoins: Set<string>;
  onToggleSelect: (coinSymbol: string) => void;
  onToggleSelectAll: (checked: boolean) => void;
}

type SortKey = 'coin' | 'currentPrice' | 'stcg' | 'ltcg' | 'holdings';
type SortOrder = 'asc' | 'desc';

export default function HoldingsTable({
  holdings,
  selectedCoins,
  onToggleSelect,
  onToggleSelectAll,
}: HoldingsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('coin');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [showAll, setShowAll] = useState(false);

  // Currency Formatter
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 6, // Larger precision for low value altcoins
    }).format(val);
  };

  // Large numbers / coin counts formatter
  const formatCoinCount = (val: number) => {
    if (val === 0) return '0';
    if (Math.abs(val) < 0.000001) {
      return val.toExponential(4);
    }
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 6,
    }).format(val);
  };

  // Handle Search and Filtering
  const filteredHoldings = useMemo(() => {
    return holdings.filter(
      (h) =>
        h.coin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.coinName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [holdings, searchTerm]);

  // Handle Sorting
  const sortedHoldings = useMemo(() => {
    const sorted = [...filteredHoldings];
    sorted.sort((a, b) => {
      let valA: any;
      let valB: any;

      switch (sortKey) {
        case 'coin':
          valA = a.coin.toLowerCase();
          valB = b.coin.toLowerCase();
          break;
        case 'currentPrice':
          valA = a.currentPrice;
          valB = b.currentPrice;
          break;
        case 'stcg':
          valA = a.stcg.gain;
          valB = b.stcg.gain;
          break;
        case 'ltcg':
          valA = a.ltcg.gain;
          valB = b.ltcg.gain;
          break;
        case 'holdings':
          valA = a.totalHolding * a.currentPrice;
          valB = b.totalHolding * b.currentPrice;
          break;
        default:
          return 0;
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredHoldings, sortKey, sortOrder]);

  // Determine items to render based on showAll
  const itemsToRender = showAll ? sortedHoldings : sortedHoldings.slice(0, 8);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc'); // Default to descending on first click
    }
  };

  const isAllSelected = useMemo(() => {
    if (filteredHoldings.length === 0) return false;
    return filteredHoldings.every((h) => selectedCoins.has(h.coin));
  }, [filteredHoldings, selectedCoins]);

  const handleSelectAllClick = () => {
    onToggleSelectAll(!isAllSelected);
  };

  return (
    <div className="holdings-section">
      <div className="holdings-header-row">
        <h3 className="holdings-title">
          Holdings 
          <span className="holdings-count">
            {filteredHoldings.length} Assets
          </span>
        </h3>
        
        <div className="controls-group">
          <div className="search-container">
            <span className="search-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search assets..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="non-sortable" style={{ width: '50px', textAlign: 'center' }}>
                <div 
                  className={`custom-checkbox ${isAllSelected ? 'checked' : ''}`}
                  onClick={handleSelectAllClick}
                >
                  {isAllSelected && <div className="checkmark" />}
                </div>
              </th>
              <th onClick={() => handleSort('coin')}>
                Asset 
                {sortKey === 'coin' && (
                  <span className="sort-icon">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                )}
              </th>
              <th onClick={() => handleSort('holdings')}>
                Holdings
                {sortKey === 'holdings' && (
                  <span className="sort-icon">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                )}
              </th>
              <th onClick={() => handleSort('currentPrice')}>
                Current Price
                {sortKey === 'currentPrice' && (
                  <span className="sort-icon">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                )}
              </th>
              <th onClick={() => handleSort('stcg')}>
                Short-Term Gain
                {sortKey === 'stcg' && (
                  <span className="sort-icon">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                )}
              </th>
              <th onClick={() => handleSort('ltcg')}>
                Long-Term Gain
                {sortKey === 'ltcg' && (
                  <span className="sort-icon">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                )}
              </th>
              <th className="non-sortable">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {itemsToRender.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  No assets found matching your criteria.
                </td>
              </tr>
            ) : (
              itemsToRender.map((holding, index) => {
                const isSelected = selectedCoins.has(holding.coin);
                const stcgGain = holding.stcg.gain;
                const ltcgGain = holding.ltcg.gain;
                
                return (
                  <tr key={`${holding.coin}-${index}`} className={isSelected ? 'selected' : ''}>
                    <td style={{ textAlign: 'center' }}>
                      <div 
                        className={`custom-checkbox ${isSelected ? 'checked' : ''}`}
                        onClick={() => onToggleSelect(holding.coin)}
                      >
                        {isSelected && <div className="checkmark" />}
                      </div>
                    </td>
                    <td>
                      <div className="asset-cell">
                        <div className="asset-logo-container">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={holding.logo}
                            alt={`${holding.coin} Logo`}
                            className="asset-logo"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg';
                            }}
                          />
                        </div>
                        <div>
                          <div className="asset-symbol">{holding.coin}</div>
                          <div className="asset-name">{holding.coinName}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="val-primary">{formatCoinCount(holding.totalHolding)}</div>
                      <div className="val-secondary">Avg: {formatCurrency(holding.averageBuyPrice)}</div>
                    </td>
                    <td className="val-primary">
                      {formatCurrency(holding.currentPrice)}
                    </td>
                    <td>
                      <div className="gains-cell">
                        <span className={`gain-pill ${stcgGain > 0 ? 'positive' : stcgGain < 0 ? 'negative' : 'zero'}`}>
                          {stcgGain > 0 ? '+' : ''}{formatCurrency(stcgGain)}
                        </span>
                        <span className="val-secondary">Bal: {formatCoinCount(holding.stcg.balance)}</span>
                      </div>
                    </td>
                    <td>
                      <div className="gains-cell">
                        <span className={`gain-pill ${ltcgGain > 0 ? 'positive' : ltcgGain < 0 ? 'negative' : 'zero'}`}>
                          {ltcgGain > 0 ? '+' : ''}{formatCurrency(ltcgGain)}
                        </span>
                        <span className="val-secondary">Bal: {formatCoinCount(holding.ltcg.balance)}</span>
                      </div>
                    </td>
                    <td>
                      <div className="sell-input-container">
                        {isSelected ? formatCoinCount(holding.totalHolding) : '0.00'}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {sortedHoldings.length > 8 && (
        <div className="view-more-container">
          <button 
            className="view-more-btn"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? (
              <>
                Collapse List
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="18 15 12 9 6 15"></polyline>
                </svg>
              </>
            ) : (
              <>
                View All {sortedHoldings.length} Assets
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
