import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

const categories = ["All", "Fruits", "Drinks", "Bakery", "Dairy", "Meat", "Vegetables"]; 

export default function CategoryFilter({ value, onChange }) {
  return (
    <FormControl fullWidth sx={{ mb: 2 }}>
      <InputLabel>Category</InputLabel>
      <Select
        value={value}
        label="Category"
        onChange={(e) => onChange(e.target.value)}
        sx={{ borderRadius: 2 }}
      >
        {categories.map((cat) => (
          <MenuItem key={cat} value={cat}>
            {cat}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
