import './App.css'
import Header from './components/Header'
import View from './components/View'
import Setup from './components/Setup'
import QuizContextProvider from './context/QuizContext'
import ThemeContextProvider from './context/ThemeContext'

function App() {

  return (
    <>
    <ThemeContextProvider>
      <QuizContextProvider>
        <Header />
        <View />
      </QuizContextProvider>
    </ThemeContextProvider>
    </>
  )
}

export default App
