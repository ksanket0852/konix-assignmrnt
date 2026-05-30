import React from 'react';

interface GainsSummary {
  profits: number;
  losses: number;
}

interface CapitalGains {
  stcg: GainsSummary;
  ltcg: GainsSummary;
}

interface DashboardCardProps {
  type: 'pre' | 'post';
  data: CapitalGains;
  savings?: number;
}

export default function DashboardCard({ type, data, savings }: DashboardCardProps) {
  const isPre = type === 'pre';
  
  // Calculate Net Short-term Gains
  const netStcg = data.stcg.profits - data.stcg.losses;
  // Calculate Net Long-term Gains
  const netLtcg = data.ltcg.profits - data.ltcg.losses;
  // Calculate Realised Capital Gains
  const realisedGains = netStcg + netLtcg;

  // Format currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(val);
  };

  return (
    <div className={`gains-card ${isPre ? 'pre-harvest' : 'post-harvest'}`}>
      <span className="card-tag">{isPre ? 'Current State' : 'Simulated State'}</span>
      <h3 className="card-title">{isPre ? 'Pre-Harvesting Gains' : 'After Harvesting Gains'}</h3>
      
      <div className={`realised-gains-amount ${realisedGains >= 0 ? 'positive' : 'negative'}`}>
        <span>{formatCurrency(realisedGains)}</span>
      </div>
      
      <div className="gain-details-list">
        {/* Short-Term Capital Gains */}
        <div className="gain-detail-item">
          <div className="detail-label-group">
            <span className="detail-label">Short-Term Capital Gains (STCG)</span>
            <span className="detail-sublabel">
              Profits: {formatCurrency(data.stcg.profits)} | Losses: {formatCurrency(data.stcg.losses)}
            </span>
          </div>
          <span className={`detail-value net ${netStcg >= 0 ? 'positive' : 'negative'} ${!isPre ? 'post-harvest-val' : ''}`}>
            {netStcg >= 0 ? '+' : ''}{formatCurrency(netStcg)}
          </span>
        </div>

        {/* Long-Term Capital Gains */}
        <div className="gain-detail-item">
          <div className="detail-label-group">
            <span className="detail-label">Long-Term Capital Gains (LTCG)</span>
            <span className="detail-sublabel">
              Profits: {formatCurrency(data.ltcg.profits)} | Losses: {formatCurrency(data.ltcg.losses)}
            </span>
          </div>
          <span className={`detail-value net ${netLtcg >= 0 ? 'positive' : 'negative'} ${!isPre ? 'post-harvest-val' : ''}`}>
            {netLtcg >= 0 ? '+' : ''}{formatCurrency(netLtcg)}
          </span>
        </div>
      </div>

      {/* Savings Banner */}
      {!isPre && savings !== undefined && savings > 0 && (
        <div className="savings-banner">
          <div className="savings-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16.5 9H13V6H11V9H8.5V11H11V13H8.5V15H11V18H13V15H15.5V13H13V11H15.5V9H16.5ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
            </svg>
          </div>
          <span className="savings-text">You're going to save {formatCurrency(savings)} in capital gains!</span>
        </div>
      )}
    </div>
  );
}
