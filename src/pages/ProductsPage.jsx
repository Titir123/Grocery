import { useState } from "react";
import { Container, Grid, Typography } from "@mui/material";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import SortBy from "../components/SortBy";
import { Link } from "react-router-dom";

export default function ProductsPage() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("none");

  let filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || p.category === category)
  );

  if (sort === "low-high") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  }
  if (sort === "high-low") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }


  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Products</Typography>
       <div style={{ display: "flex", justifyContent: "flex-start" }}>
        
  <Link to="/Cart">
    <button
      style={{
        backgroundColor: "blue",
        color: "white",
        padding: "8px 16px",
        borderRadius: "6px"
      }}
    >
      Show Cart
    </button>
  </Link>
</div>


      <br /><br /><SearchBar value={search} onChange={setSearch} />
      <CategoryFilter value={category} onChange={setCategory} />
      <SortBy value={sort} onChange={setSort} />

      <Grid container spacing={2} sx={{ mt: 2 }}>
        {filtered.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProductCard product={p}/>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
