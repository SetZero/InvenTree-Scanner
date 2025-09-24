import React, { useState, useEffect } from 'react';
import { Paper, Box, Typography, Button, CircularProgress } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

interface InventoryActionsProps {
  location: string | null;
  currentStock: number | null;
  loading?: boolean;
  onAddStock: (quantity: number) => void;
  onRemoveStock: (quantity: number) => void;
}

export default function InventoryActions({
  location,
  currentStock,
  loading = false,
  onAddStock,
  onRemoveStock,
}: InventoryActionsProps) {
  const [quantityChange, setQuantityChange] = useState(1);
  const [newStock, setNewStock] = useState<number | null>(null);

  useEffect(() => {
    if (currentStock !== null) {
      setNewStock(currentStock + quantityChange);
    } else {
      setNewStock(null);
    }
  }, [quantityChange, currentStock]);

  const changeQuantity = (delta: number) => {
    setQuantityChange((prev) => {
      const newValue = prev + delta;
      return newValue < 1 ? 1 : newValue;
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value, 10);
    if (isNaN(val) || val < 1) val = 1;
    setQuantityChange(val);
  };

  const handleAdd = () => {
    onAddStock(quantityChange);
  };

  const handleRemove = () => {
    onRemoveStock(quantityChange);
  };

  return (
    <Paper
      elevation={3}
      sx={{ borderRadius: 2, p: 2, maxWidth: 600, mx: 'auto' }}
      id="inventoryActions"
      className="result-card"
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }} className="card-header">
        <Typography variant="h6">Inventory Management</Typography>
        {loading && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }} id="inventoryLoader" className="loading-spinner">
            <CircularProgress size={20} />
            <Typography variant="body2">Checking inventory...</Typography>
          </Box>
        )}
      </Box>

      <Box id="inventoryContent" className="inventory-content">
        {location ? (
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }} className="inventory-status found">
            <CheckCircleIcon color="success" />
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">
                Product Found in Inventory
              </Typography>
              <Typography variant="body2">Location: {location}</Typography>
            </Box>
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary" mb={2}>
            Product not found in inventory.
          </Typography>
        )}

        <Box className="stock-management" sx={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 2, alignItems: 'center', mb: 3 }}>
          <Box textAlign="center" className="stock-info">
            <Typography variant="caption" color="text.secondary" className="stock-label">
              Current
            </Typography>
            <Typography variant="h5" className="stock-value" id="currentStock">
              {currentStock ?? '--'}
            </Typography>
          </Box>

          <Box className="quantity-input" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button variant="outlined" color="secondary" size="small" onClick={() => changeQuantity(-1)}>
              -
            </Button>
            <input
              type="number"
              className="form-control"
              id="quantityChange"
              value={quantityChange}
              min={1}
              onChange={handleInputChange}
              style={{ width: 70, textAlign: 'center', fontSize: '1rem', padding: '6px 10px', borderRadius: 4, borderColor: '#ccc' }}
            />
            <Button variant="outlined" color="secondary" size="small" onClick={() => changeQuantity(1)}>
              +
            </Button>
          </Box>

          <Box textAlign="center" className="stock-info">
            <Typography variant="caption" color="text.secondary" className="stock-label">
              New
            </Typography>
            <Typography variant="h5" className="stock-value" id="newStock">
              {newStock ?? '--'}
            </Typography>
          </Box>
        </Box>

        <Box className="product-actions" sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button variant="contained" color="primary" onClick={handleAdd} startIcon={<AddIcon />} sx={{ flex: 1, minWidth: 120 }}>
            Add
          </Button>
          <Button variant="outlined" color="secondary" onClick={handleRemove} startIcon={<RemoveIcon />} sx={{ flex: 1, minWidth: 120 }}>
            Remove
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}
