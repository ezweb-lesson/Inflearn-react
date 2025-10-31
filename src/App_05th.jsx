import './App.css'
import Header from './components/Header';
import Footer from './components/Footer';
import JsxBasic from './components/JsxBasic';
import add1,{PI} from './components/Math';
import {add,sub} from './components/Math2';

function App() {
  return (
    <>
      <Header/>
      <main>
        <p>Welcom to my shop</p>
        {add1(10,20)}
        {sub(10,20)}
        {add(10,20)}
        {
          PI
        }
      </main>
      <Footer/>
    </>
  )
}

export default App
