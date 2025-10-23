import React from "react";
import useFetch from "../hooks/useFetch";

export default function PostList() {
  const url = "https://httpbin.org/delay/2?query=abcd";
  const { data, error, loading, retry } = useFetch(url);

  const titles = React.useMemo(() => {
    if (!data) return [];
    const q = data.args?.query || "none";
    return [
      `Query: ${q}`,
      `Origin: ${data.origin || "unknown"}`,
      `URL: ${data.url}`,
    ];
  }, [data]);

  return (
    <div className="post-list">
      <div className="container">
        <div className="demo-card">
          <div className="demo-header">
            <h2>API Response Demo</h2>
            <div className="status-indicator">
              {loading && <span className="loading-badge">Loading</span>}
              {error && <span className="error-badge">Error</span>}
              {data && <span className="success-badge">Success</span>}
            </div>
          </div>
          
          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Fetching data from httpbin... (2 second delay)</p>
            </div>
          )}
          
          {error && (
            <div className="error-state">
              <div className="error-icon">⚠️</div>
              <h3>Something went wrong</h3>
              <p className="error-message">{error.message}</p>
              <button onClick={retry} className="retry-btn">
                Try Again
              </button>
            </div>
          )}
          
          {!loading && !error && data && (
            <div className="success-state">
              <div className="success-icon">✅</div>
              <h3>Data fetched successfully!</h3>
              <div className="response-data">
                <h4>Response Details:</h4>
                <ul className="response-list">
                  {titles.map((t, i) => (
                    <li key={i} className="response-item">
                      <span className="response-label">{t.split(':')[0]}:</span>
                      <span className="response-value">{t.split(':').slice(1).join(':')}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}