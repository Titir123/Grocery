// import { Card, CardContent, Typography, IconButton, Box } from "@mui/material";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// export function CartItem({ product, quantity }) {
//   const { removeFromCart } = useContext(CartContext);

//   return (
//     <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 2 }}>
//       <CardContent>
//         <Box display="flex" justifyContent="space-between" alignItems="center">
//           <Box>
//             <Typography variant="h6" sx={{ fontWeight: 600 }}>
//               {product.name}
//             </Typography>
//             <Typography color="text.secondary">
//               ${product.price.toFixed(2)} × {quantity} = $
//               {(product.price * quantity).toFixed(2)}
//             </Typography>
//           </Box>

//           <IconButton color="error" onClick={() => removeFromCart(product.id)}>
//             <DeleteIcon />
//           </IconButton>
//         </Box>
//       </CardContent>
//     </Card>
//   );
// }

import { Card, CardContent, CardMedia, Typography, IconButton, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartItem({ product, quantity }) {
  const { updateQuantity, removeFromCart } = useContext(CCartContext);

  return (
    <Card sx={{ mb: 2, p: 2, display: "flex", alignItems: "center", borderRadius: 3 }}>
      
      {/* Product Image */}
      <CardMedia
        component="img"
        sx={{ width: 90, height: 90, borderRadius: 2, mr: 2 }}
        image={product.image}
        alt={product.name}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {product.name}
        </Typography>

        <Typography color="text.secondary">
          Unit: ${product.price.toFixed(2)}
        </Typography>

        <Typography sx={{ fontWeight: 600, mt: 1 }}>
          Total: ${(product.price * quantity).toFixed(2)}
        </Typography>
      </CardContent>

      {/* Quantity Controls */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton onClick={() => updateQuantity(product.id, quantity - 1)}>
          <RemoveIcon />
        </IconButton>

        <Typography variant="h6">{quantity}</Typography>

        <IconButton onClick={() => updateQuantity(product.id, quantity + 1)}>
          <AddIcon />
        </IconButton>
      </Box>

      {/* Remove */}
      <IconButton
        color="error"
        sx={{ ml: 2 }}
        onClick={() => removeFromCart(product.id)}
      >
        <DeleteIcon />
      </IconButton>

    </Card>
  );
}
