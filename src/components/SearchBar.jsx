import { useState, useEffect } from 'react';
import { MdSearch } from 'react-icons/md';
import { useDebounce } from '../hooks/useDebounce';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);

  return (
    <div className="search-bar-container">
      <MdSearch className="search-icon" />
      <input
        type="text"
        className="search-input form-input"
        placeholder="Search by company or role..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
