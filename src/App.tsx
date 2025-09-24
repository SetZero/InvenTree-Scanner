import { useState } from 'react'
import './App.css'
import { ThemeProvider } from '@emotion/react'
import { Box, CssBaseline } from '@mui/material'
import Header from './components/Header/Header'
import ScannerSection from './components/ScannerSection/ScannerSection'
import ProductOverview from './components/ProductOverview/ProductOverview'
import theme from './theme/theme'

function App() {
  const [scannedCode, setScannedCode] = useState<string | null>(null)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', height: 'var(--app-height)' }}>
        <Header />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            p: 2,
            gap: 2,
            overflow: 'hidden',
          }}
        >
          <ScannerSection onBarcodeScanned={setScannedCode} />
          <ProductOverview scannedCode={scannedCode} />
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App
