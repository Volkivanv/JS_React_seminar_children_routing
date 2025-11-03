import logo from "./logo.svg";
import "./App.css";
import Box from "./components/Box";
import { useState } from "react";
import pic from "./horse.jpg";
import List from "./components/List";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ListPage from "./components/ListPage";
import DetailPage from "./components/DetailPage";

const products = [
    { id: 1, name: "Товар 1", description: "Описание товара 1", price: "100 руб." },
    { id: 2, name: "Товар 2", description: "Описание товара 2", price: "200 руб." },
    { id: 3, name: "Товар 3", description: "Описание товара 3", price: "300 руб." },
    { id: 4, name: "Товар 4", description: "Описание товара 4", price: "400 руб." },
    { id: 5, name: "Товар 5", description: "Описание товара 5", price: "500 руб." },
    { id: 6, name: "Товар 6", description: "Описание товара 6", price: "600 руб." },
    { id: 7, name: "Товар 7", description: "Описание товара 7", price: "700 руб." },
    { id: 8, name: "Товар 8", description: "Описание товара 8", price: "800 руб." },
    { id: 10, name: "Товар 9", description: "Описание товара 9", price: "900 руб." },
    { id: 11, name: "Товар 6", description: "Описание товара 6", price: "600 руб." },
    { id: 12, name: "Товар 7", description: "Описание товара 7", price: "700 руб." },
    { id: 13, name: "Товар 8", description: "Описание товара 8", price: "800 руб." },
    { id: 14, name: "Товар 9", description: "Описание товара 9", price: "900 руб." },
];

function App() {
    // const liElements = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    // const renderItem = (item, index) => {
    //     const style = {color: index % 2 === 0 ? 'blue' : 'red' };
    //     return (
    //         <div style={style}>
    //             {item} -Уникальный стиль
    //         </div>
    //     );
    // }
    // return (

    //     <div className="App">
    //         <Box>
    //             <h1>Тут будет заголовок</h1>
    //         </Box>
    //         <Box>
    //           <img src={pic} alt="horse"/>
    //         </Box>
    //         <List listItems={liElements} renderItem={renderItem}/>
    //     </div>
    // );
    return (
        <Router>
            <Routes>
                <Route path="/page/:pageNumber" element={<ListPage products={products} />} />
                <Route path="/product/:productId" element={<DetailPage products={products} />} />
                <Route path="/" element={<ListPage products={products} />} />
            </Routes>
        </Router>
    );
}

export default App;
