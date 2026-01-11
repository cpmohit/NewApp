import './App.css';
import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';
export default class App extends Component {
  defaultPageSize =9;

  apiKey = process.env.REACT_APP_NEWS_API_KEY;
 
  //apiKey = "48900e9536544787b1843dce24ac7c3f";
  state = { 
    progress:0 
  }

  setProgress = (progress) => {
      this.setState({progress: progress});
  } 

  render() {
   // console.log(process.env)
    return (
      <>
      <div>
      <Router>
          <Navbar/>
          <LoadingBar
            color="#f11946"
            progress={this.state.progress}
          />
          <Routes>
                 <Route exact path="/" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key ="general" country="us" defaultPageSize = {this.defaultPageSize} category="general"/>} />
                 <Route exact path="/business" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="business" country="us" defaultPageSize = {this.defaultPageSize} category="business"/>} />
                 <Route exact path="/entertainment" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="entertainment" country="us" defaultPageSize = {this.defaultPageSize} category="entertainment"/>} />
                 <Route exact path="/sports" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="sports" country="us" defaultPageSize = {this.defaultPageSize} category="sports"/>} />
                 <Route exact path="/technology" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="technology" country="us" defaultPageSize = {this.defaultPageSize} category="technology" />} />
                 <Route exact path="/health" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="health" country="us" defaultPageSize = {this.defaultPageSize} category="health" />} />
                 <Route exact path="/science" element ={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="science" country="us" defaultPageSize = {this.defaultPageSize} category="science" />} />
          </Routes>
        </Router>
        </div>
      </>
    )
  }
}

