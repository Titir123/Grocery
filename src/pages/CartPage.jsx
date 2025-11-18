import { useContext } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Button,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, getTotal } = useContext(CartContext);

  const items = Object.values(cart);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Your Cart
      </Typography>

      {items.length === 0 && (
        <Typography variant="h6" sx={{ mt: 4 }}>
          Your cart is empty.
        </Typography>
      )}

      {items.map(({ product, quantity }) => (
        <Card
          key={product.id}
          sx={{
            mb: 2,
            display: "flex",
            alignItems: "center",
            p: 2,
            borderRadius: 3,
          }}
        >
          
          <CardMedia
            component="img"
            alt={product.name}
            image={product.image}
            sx={{ width: 110, height: 110, borderRadius: 2, mr: 2 }}
          />

         
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {product.name}
            </Typography>

            <Typography sx={{ color: "text.secondary" }}>
              Unit Price: ${product.price.toFixed(2)}
            </Typography>

            <Typography sx={{ mt: 1, fontWeight: 600 }}>
              Total: ${(product.price * quantity).toFixed(2)}
            </Typography>
          </CardContent>

        
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              onClick={() => updateQuantity(product.id, quantity - 1)}
            >
              <RemoveIcon />
            </IconButton>

            <Typography variant="h6">{quantity}</Typography>

            <IconButton
              onClick={() => updateQuantity(product.id, quantity + 1)}
            >
              <AddIcon />
            </IconButton>
          </Box>

         
          <IconButton
            sx={{ ml: 2 }}
            color="error"
            onClick={() => removeFromCart(product.id)}
          >
            <DeleteIcon />
          </IconButton>
        </Card>
      ))}

     
      {items.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Grand Total: ${getTotal().toFixed(2)}
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{ borderRadius: 3, px: 4 }}
          >
            Checkout
          </Button>
        </>
      )}
    </Box>
  );
}
