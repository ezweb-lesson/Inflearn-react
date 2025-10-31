import './App.css'
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import { useState } from 'react';
import list from "./list_icon.png";
import { FaThList } from "react-icons/fa";

function Counter(){
  /*
  const init = useState(0);
  console.log(init); //[0, ƒ]
  */
  const [count,setCount] = useState(0);
  
  const handleIncrement = ()=>{
    setCount(prev=> prev + 1);
    // count = count + 1;
  }

  return(
    <>
      <h4>현재 수량: {count}</h4>
      {/* <button onClick={()=>{setCount(count + 1)}}>+1</button> */}
      {/* <button onClick={()=>setCount(count + 1)}>+1</button> */}
      {/* <button onClick={()=>setCount(prev=> prev + 1)}>+1</button> */}
      <button onClick={handleIncrement}>+1</button>
    </>
  )
}
function InputBox(){
  const [text, setText] = useState('');
  return(
    <input value={text} onChange={e=>setText(e.target.value)}/>
  )
}
function Greeting({isLogin}){
  
    return <>
      {/* <p>환영합니다.</p>
      {isLogin && <button>로그아웃</button>}       */}
      {isLogin ? <p>환영합니다.</p> :  <p>로그인해주세요.</p>}
    </>

 
}

function LoginBox(){
  const ADMIN_PW = '1234';
  const[password,setPassword] =useState('');
  const[isLogin, setIsLogin] = useState(false);
  const handleLogin = ()=>{
    if(password === ADMIN_PW){
      setIsLogin(true);
    } else{
      setIsLogin(false);
    }
  }

  return(
    <div>
      <h4>관리자 로그인</h4>
      <input 
        type="password" 
        placeholder="비밀번호 입력" 
        value={password}
        onChange={e=>setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
      <Greeting isLogin={isLogin}/>
    </div>
  )
  
}

function App() {
  const product = {title: '노트북', price: '1,200,000'};
  const handleClick = ()=> alert('클릭되었습니다.');
  const items = [
    {id:1, title:'노트북', price:"1,200,000"},
    {id:2, title:'핸드폰', price:"1,500,000"},
    {id:3, title:'태블릿', price:"800,000"}
  ];

  const forList = [];
  for(let i=0;i<items.length;i++){
    const p = items[i];
    forList.push(<ProductCard key={p.id} title={p.title} price={p.price}/>)
  }
  const forOfList = [];
  for(const p of items){
    forOfList.push(<ProductCard key={p.id} title={p.title} price={p.price}/>)
  }
  const mapList = items.map(p=>(<ProductCard key={p.id} title={p.title} price={p.price}/>))

  return (
    <>
      <Header/>
      <main className='card'>
       <img src="/vite.svg" alt="로고" />
       <img src={list} alt="list" />
       <FaThList/>
       <ProductCard title={product.title} price={product.price}/>
       <Counter/>
       <hr />
       <button onClick={handleClick}>클릭</button>
       <hr />
       <InputBox/>
       <hr />
       <h2>if 분기 예제</h2>
       <LoginBox/>
       <hr />
       <h2>리스트 렌더링</h2>
       <h3>for반복문</h3>
       <div>{forList}</div>

       <h3>forof반복문</h3>
       <div>{forOfList}</div>

       <h3>map반복문</h3>
       <div>{mapList}</div>

      </main>
      <Footer/>
    </>
  )
}

export default App
