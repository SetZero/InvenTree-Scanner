import { Box, Paper, Typography } from '@mui/material';
import ScannedBarcode from './ScannedBarcode';
import ProductInfo from './ProductInfo';
import InventoryManagement from './InventoryManagement';

interface ProductOverviewProps {
  scannedCode: string | null;
}

export default function ProductOverview({ scannedCode }: ProductOverviewProps) {
  if (!scannedCode) {
    return (
      <Paper sx={{ flex: 1, p: 2, borderRadius: 2, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Scan a barcode to see product details here.
        </Typography>
      </Paper>
    );
  }

  return (
    <Box sx={{ flex: 1, borderRadius: 2, overflowY: 'auto' }}>
      <ScannedBarcode vendor="Lorem Ipsum" barcode={scannedCode} scanTime={new Date()} />
      <ProductInfo product={{ partNumber: scannedCode, manufacturer: '', quantity: 0, unitPrice: 0, description: '' }} key={scannedCode} />
      <InventoryManagement currentStock={0} location={null} loading={false} onAddStock={() => {}} onRemoveStock={() => {}} />
    </Box>
  );
}