import { SearchOutlined } from '@ant-design/icons';
import { FormControl, InputAdornment, OutlinedInput } from '@mui/material';
import React from 'react';

const Search = ({ onChange, placeholder }) => {
  return (
    <FormControl sx={{ width: { xs: '100%', md: 250 } }}>
      <OutlinedInput
        size="small"
        id="header-search"
        startAdornment={
          <InputAdornment position="start" sx={{ mr: -0.5 }}>
            <SearchOutlined />
          </InputAdornment>
        }
        aria-describedby="header-search-text"
        inputProps={{
          'aria-label': 'weight'
        }}
        placeholder={placeholder || 'Search...'}
        onChange={onChange}
      />
    </FormControl>
  );
};

export default Search;
