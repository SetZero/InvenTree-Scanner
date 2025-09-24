import { useRef, useEffect, useState } from 'react';
import { Box, Paper, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { BrowserMultiFormatReader, BarcodeFormat, DecodeHintType } from '@zxing/library';

interface ScannerSectionProps {
  onBarcodeScanned: (code: string) => void;
}

export default function ScannerSection({ onBarcodeScanned }: ScannerSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const theme = useTheme();
  const [scanning, setScanning] = useState(false);
  const [manualDialogOpen, setManualDialogOpen] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [hasScannedData, setHasScannedData] = useState(false);  // Track if barcode was scanned successfully
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);

  const formatsToScan = [
    BarcodeFormat.CODE_39,
    BarcodeFormat.CODE_128,
    BarcodeFormat.CODABAR,
    BarcodeFormat.DATA_MATRIX,
    BarcodeFormat.UPC_A,
    BarcodeFormat.UPC_E,
    BarcodeFormat.ITF,
    BarcodeFormat.PDF_417,
    BarcodeFormat.QR_CODE,
    BarcodeFormat.AZTEC,
    BarcodeFormat.EAN_8,
    BarcodeFormat.RSS_14,          // GS1 DataBar
    BarcodeFormat.RSS_EXPANDED,    // GS1 Expanded
    BarcodeFormat.EAN_13,
    BarcodeFormat.CODE_93,
    BarcodeFormat.MAXICODE,
  ];

  useEffect(() => {
    codeReaderRef.current = new BrowserMultiFormatReader();
    return () => {
      codeReaderRef.current?.reset();
    };
  }, []);

  // Wrapper to handle scan result and update state
  const handleBarcodeScanned = (code: string) => {
    onBarcodeScanned(code);
    setHasScannedData(true);
    stopScan();
  };

  const startScan = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      console.error('Camera access is not supported or allowed in this context.');
      setScanning(false);
      return;
    }

    setHasScannedData(false); // Show camera preview when starting a new scan
    setScanning(true);

    if (videoRef.current && codeReaderRef.current) {
      try {
        const hints = new Map();
        hints.set(DecodeHintType.POSSIBLE_FORMATS, formatsToScan);
        codeReaderRef.current.hints = hints;

        const constraints = {
          video: {
            facingMode: 'environment',
            width: { ideal: 1270 },
            height: { ideal: 720 },
          },
        };

        await codeReaderRef.current.decodeFromConstraints(
          constraints,
          videoRef.current,
          (result, err) => {
            if (result) {
              handleBarcodeScanned(result.getText());
            } else if (err && err.name !== 'NotFoundException') {
              console.error(err);
            }
          }
        );
      } catch (err) {
        console.error(err);
        setScanning(false);
      }
    }
  };

  const stopScan = () => {
    codeReaderRef.current?.reset();
    setScanning(false);
  };

  // Manual input handlers
  const openManualDialog = () => {
    setManualInput('');
    setManualDialogOpen(true);
  };

  const handleManualConfirm = () => {
    if (manualInput.trim() !== '') {
      onBarcodeScanned(manualInput.trim());
    }
    setManualDialogOpen(false);
  };

  const handleManualCancel = () => {
    setManualInput('');
    setManualDialogOpen(false);
  };

  return (
    <>
      <Paper
        elevation={3}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          p: 2,
          bgcolor: theme.palette.background.paper,
          borderRadius: 2,
          position: 'sticky',
          top: 0,
          zIndex: theme.zIndex.appBar + 1, // ensures it stays above most content
        }}
      >
        {/* Conditionally render camera preview only if no scan data */}
        {!hasScannedData && (
          <Box
            sx={{
              height: 300,
              borderRadius: 2,
              border: `2px solid ${theme.palette.primary.main}`,
              backgroundColor: theme.palette.grey[100],
              position: 'relative',
              overflow: 'hidden',
              mb: 2,
            }}
          >
            <video
              ref={videoRef}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
              playsInline
            />
            {!scanning && (
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  bgcolor: 'rgba(0,0,0,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}
              >
                Camera preview will appear here
              </Box>
            )}
          </Box>
        )}

        <Box
          sx={{
            display: 'flex',
            gap: 1,
            mb: 1,
            flexDirection: { xs: 'row', lg: 'column' },
            '& > button': {
              flex: 1,
              width: { xs: 'auto', lg: '100%' },
            },
          }}
        >
          {!scanning ? (
            <Button variant="contained" color="primary" onClick={startScan} sx={{ flex: 1 }}>
              Start Scan
            </Button>
          ) : (
            <Button variant="outlined" color="secondary" onClick={stopScan} sx={{ flex: 1 }}>
              Stop Scan
            </Button>
          )}
          <Button variant="outlined" color="primary" onClick={openManualDialog} sx={{ flex: 1 }}>
            Enter Manually
          </Button>
        </Box>
      </Paper>

      <Dialog open={manualDialogOpen} onClose={handleManualCancel}>
        <DialogTitle>Manual Barcode Entry</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="Enter Barcode"
            variant="outlined"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleManualConfirm();
              }
              if (e.key === 'Escape') {
                handleManualCancel();
              }
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleManualCancel} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleManualConfirm} variant="contained" color="primary">
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
