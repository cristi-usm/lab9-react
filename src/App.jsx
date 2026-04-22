import './App.css'
import Header from './components/Header'
import View from './components/View'
import Setup from './components/Setup'
import QuizContextProvider from './context/QuizContext'

function App() {

  return (
    <>
    <Header />
    <QuizContextProvider>
      <View />
    </QuizContextProvider>
    </>
  )
}

export default App
