import { Card, CardContent, CardMedia, Typography, Button, Box } from "@mui/material";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="160"
        image={product.image}
        alt={product.name}
        style={{ objectFit: "cover" }}
      />

      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {product.name}
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 2 }}>
          ${product.price.toFixed(2)}
        </Typography>

        <Box textAlign="right">
          <Button
            variant="contained"
            onClick={() => addToCart(product)}
            sx={{ borderRadius: 2, textTransform: "none", px: 3 }}
          >
            Add to Cart
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
