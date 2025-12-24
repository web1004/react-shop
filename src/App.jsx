//1.전체 상품 페이지, 로그인, 상품 상세 페이지
//1-1.네비게이션 바 만들기
//2.전체 상품페이지에서는 전체 상품을 볼수 있다.
//3.로그인 버튼을 누르면 로그인 페이지가 나온다.
//4.상품 디테일을 눌렀으나, 로그인이 안되어있을 경우에는 로그인 페이지가 먼저 나온다.
//5.로그인이 되어 있을 경우에는 상품 디테일 페이지를 볼 수 있다.
//6.로그아웃 버튼을 클릭하면 로그아웃이 된다.
//7.로그아웃이 되면 상품 디테일 페이지를 볼수 없다. 다시 로그인페이지가 보인다.
//8.로그인과 로그아웃이 전환되어야 한다.(토글)
//9.상품을 검색할 수 있다.

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProductAll from './page/ProductAll';
import Login from './page/Login';
import ProductDetail from './page/ProductDetail';
import Navbar from './component/Navbar';
import PrivateRoute from './route/PrivateRoute';


function App() {
  const [authenicate, setAuthenicate] = useState(false); 
  //true이면 로그인이 됨, false이면 로그인이 안됨
  //로그인 버튼을 누르면 authenicate의 값이 true로 바뀌도록 만들어야 함

  useEffect(()=>{
    console.log('aaa',authenicate);
  },[authenicate]); //값이 바뀔때마다

  return (
    <div>
      <Navbar authenicate={authenicate} setAuthenicate={setAuthenicate}/>
      <Routes>
        <Route path="/" element={<ProductAll/>}/>
        <Route path="/login" element={<Login setAuthenicate={setAuthenicate}/>}/>
        <Route path="/product/:id" element={<PrivateRoute authenicate={authenicate}/>}/>
      </Routes>
    </div>
  )
}

export default App;

/* 리엑트 라우터설치
npm install react-router-dom
*/