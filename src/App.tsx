import { ThemeProvider } from 'styled-components'
import { PhotoAlbum } from './components/PhotoAlbum'
import { GlobalStyle } from './styles/GlobalStyle'
import { theme } from './styles/theme'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <PhotoAlbum />
    </ThemeProvider>
  )
}

export default App
