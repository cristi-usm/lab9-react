import React from 'react';

function CategorySelect({ value, onChange, categories }) {
  return (
    <div className="inputGroup">
      <label htmlFor="category">Category:</label>
      <select
        id="category"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="toate">Toate</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategorySelect;
