import { TextField } from "@mui/material";

export default function SearchBar({ value, onChange }) {
  return (
    <TextField
      fullWidth
      label="Search products..."
      variant="outlined"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={{ mb: 2, borderRadius: 2 }}
    />
  );
}

