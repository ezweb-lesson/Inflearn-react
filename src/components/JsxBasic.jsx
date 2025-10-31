export default function JsxBasic(){
  const user ={name:"kim", age:32};
  const getGreeting = (name)=>`안녕하세요, ${name}`;
  return (
    <>
      <h1 className="title">JSX 기초 문법</h1>
      <h2>jsx = javascript + xml</h2>
      <label htmlFor="username">Username</label>
      <input type="text" id="username"/>
      {user.name}
      {getGreeting('홍길동')}
      <p>3*7={3*7}</p>
      {/* <h3>반갑습니다.</h3> */}
      <button onClick={()=>{alert('반갑습니다.')}}>클릭</button>
    </>
  )
}