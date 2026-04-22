import React from 'react';

function UsernameInput({ value, onChange, error }) {
  return (
    <div className="inputGroup">
      <label htmlFor="username">Username:</label>
      <input
        id="username"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your name"
        maxLength="50"
        className={error ? 'inputError' : ''}
      />
      {error && <p className="errorMessage">{error}</p>}
    </div>
  );
}

export default UsernameInput;
