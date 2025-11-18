import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

export default function SortBy({ value, onChange }) {
  return (
    <FormControl fullWidth sx={{ mb: 2 }}>
      <InputLabel>Sort By</InputLabel>
      <Select
        value={value}
        label="Sort By"
        onChange={(e) => onChange(e.target.value)}
        sx={{ borderRadius: 2 }}
      >
        <MenuItem value="none">Default</MenuItem>
        <MenuItem value="low-high">Price: Low to High</MenuItem>
        <MenuItem value="high-low">Price: High to Low</MenuItem>
      </Select>
    </FormControl>
  );
}
