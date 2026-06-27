import React from 'react';
import { TextField, InputAdornment, IconButton, Box } from '@mui/material';
import { MdSearch, MdMyLocation } from 'react-icons/md';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', mb: 3 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search city (e.g., London, New York)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <MdSearch size={24} color="#49454F" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton aria-label="current location">
                  <MdMyLocation size={20} color="#6750A4" />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
        sx={{ backgroundColor: '#F3EDF7' }}
      />
    </Box>
  );
}