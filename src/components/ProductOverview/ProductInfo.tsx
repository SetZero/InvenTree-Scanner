import React from 'react';
import { Box, Typography, Paper, Link, Button, CircularProgress } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';

interface ProductInfoType {
  partNumber: string;
  manufacturer: string;
  quantity: number;
  unitPrice: number;
  description: string;
  datasheetUrl?: string;
  loading?: boolean;
}

interface ProductInfoProps {
  product: ProductInfoType | null;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  if (!product) {
    return (
      <Paper elevation={3} sx={{ borderRadius: 2, p: 2, maxWidth: 600, mx: 'auto' }} id="productInfo" className="result-card">
        <Typography variant="h6" sx={{ mb: 2 }} className="card-header">
          Product Information
        </Typography>
        <Typography variant="body2" color="text.secondary">
          No product information available.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper elevation={3} sx={{ borderRadius: 2, p: 2, maxWidth: 600, mx: 'auto' }} id="productInfo" className="result-card">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }} className="card-header">
        <Typography variant="h6">Product Information</Typography>
        {product.loading && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }} id="productLoader" className="loading-spinner">
            <CircularProgress size={20} />
            <Typography variant="body2">Fetching product data...</Typography>
          </Box>
        )}
      </Box>

      <Box sx={{ mb: 3 }} id="productDetails" className="product-details">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 2,
            mb: 3,
          }}
          className="product-grid"
        >
          <Box className="product-field">
            <Typography variant="caption" color="text.secondary" className="product-label">
              Part Number
            </Typography>
            <Typography variant="body1" className="product-value">
              {product.partNumber}
            </Typography>
          </Box>

          <Box className="product-field">
            <Typography variant="caption" color="text.secondary" className="product-label">
              Manufacturer
            </Typography>
            <Typography variant="body1" className="product-value">
              {product.manufacturer}
            </Typography>
          </Box>

          <Box className="product-field">
            <Typography variant="caption" color="text.secondary" className="product-label">
              Quantity
            </Typography>
            <Typography variant="body1" className="product-value">
              {product.quantity}
            </Typography>
          </Box>

          <Box className="product-field">
            <Typography variant="caption" color="text.secondary" className="product-label">
              Unit Price
            </Typography>
            <Typography variant="body1" className="product-value">${product.unitPrice.toFixed(2)}</Typography>
          </Box>

          <Box className="product-field product-description" sx={{ gridColumn: '1 / -1' }}>
            <Typography variant="caption" color="text.secondary" className="product-label">
              Description
            </Typography>
            <Typography variant="body1" className="product-value">
              {product.description}
            </Typography>
          </Box>
        </Box>

        {product.datasheetUrl && (
          <Box className="product-actions">
            <Link href={product.datasheetUrl} target="_blank" underline="none" sx={{ display: 'inline-flex' }}>
              <Button variant="outlined" startIcon={<DescriptionIcon />}>
                View Datasheet
              </Button>
            </Link>
          </Box>
        )}
      </Box>
    </Paper>
  );
}
