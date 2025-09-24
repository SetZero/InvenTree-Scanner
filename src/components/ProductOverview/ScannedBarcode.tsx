import React from 'react';
import { Box, Typography, Chip, Paper } from '@mui/material';

interface ScannedBarcodeProps {
  vendor: string;
  barcode: string;
  scanTime: Date;
}

const vendorColors: Record<string, string> = {
  mouser: '#0066cc',
  digikey: '#cc0000',
  lcsc: '#ff6600',
  aliexpress: '#ff4747',
  unknown: 'gray',
};

export default function ScannedBarcode({ vendor, barcode, scanTime }: ScannedBarcodeProps) {
  const vendorLower = vendor.toLowerCase();
  const badgeColor = vendorColors[vendorLower] || vendorColors.unknown;

  return (
    <Paper
      elevation={3}
      sx={{
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
        maxWidth: 600,
        mx: 'auto',
      }}
      id="barcodeResult"
      className="result-card"
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
          p: 2,
        }}
        className="card-header"
      >
        <Typography variant="h6" component="h3">
          Scanned Barcode
        </Typography>
        <Chip
          label={vendorLower}
          sx={{
            bgcolor: badgeColor,
            color: '#fff',
            textTransform: 'capitalize',
            fontWeight: 'bold',
            cursor: 'default',
          }}
          className={`vendor-badge ${vendorLower}`}
          id="vendorBadge"
          size="small"
        />
      </Box>
      <Box sx={{ p: 2 }} className="barcode-info">
        <Typography
          variant="body2"
          component="div"
          sx={{
            fontFamily: 'monospace',
            backgroundColor: 'background.default',
            borderRadius: 1,
            p: 1,
            wordBreak: 'break-word',
          }}
          id="barcodeCode"
          className="barcode-code"
        >
          {barcode}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ mt: 1 }}
          id="scanTime"
          className="barcode-meta"
        >
          {scanTime.toLocaleString()}
        </Typography>
      </Box>
    </Paper>
  );
}
