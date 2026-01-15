import './App.css';
import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';

const App = () => {
//export default class App extends Component {
  const defaultPageSize = 9;
  const apiKey = process.env.REACT_APP_NEWS_API_KEY;

  const [progress, setProgress] = useState(0);

  //apiKey = "48900e9536544787b1843dce24ac7c3f";
  // state = { 
  //   progress:0 
  // }
  const updateProgress = (progress) => {
    setProgress(progress);
  };

  useEffect(() => {
      updateProgress(0);
  }, []);


  // setProgress = (progress) => {
  //     this.setState({progress: progress});
  // } 

  //render() {
   // console.log(process.env)
    return (
      <>
      <div>
      <Router>
          <Navbar/>
          <LoadingBar
            color="#f11946"
            // progress={this.state.progress}
            progress={progress}
          />
          <Routes>
              <Route path="/" element={ <News setProgress={updateProgress} apiKey={apiKey} key="general" country="us" defaultPageSize={defaultPageSize} category={"general"} /> } />    
              <Route path="/business" element={ <News setProgress={updateProgress} apiKey={apiKey} key="business" country="us" defaultPageSize={defaultPageSize} category={"business"} /> } />   
              <Route path="/entertainment" element={ <News setProgress={updateProgress} apiKey={apiKey} key="entertainment" country="us" defaultPageSize={defaultPageSize} category= {"entertainment"} /> } />  
              <Route path="/sports" element={ <News setProgress={updateProgress} apiKey={apiKey} key="sports" country="us" defaultPageSize={defaultPageSize} category= {"sports"} /> } />  
              <Route path="/technology" element={ <News setProgress={updateProgress} apiKey={apiKey} key="technology" country="us" defaultPageSize={defaultPageSize} category= {"technology"} /> } /> 
              <Route path="/health" element={ <News setProgress={updateProgress} apiKey={apiKey} key="health" country="us" defaultPageSize={defaultPageSize} category= {"health"} /> }  />
              <Route path="/science" element={ <News setProgress={updateProgress} apiKey={apiKey} key="science" country="us" defaultPageSize={defaultPageSize} category= {"science"} /> }  />
            
                 {/* <Route exact path="/" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key ="general" country="us" defaultPageSize = {this.defaultPageSize} category="general"/>} />
                 <Route exact path="/business" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="business" country="us" defaultPageSize = {this.defaultPageSize} category="business"/>} />
                 <Route exact path="/entertainment" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="entertainment" country="us" defaultPageSize = {this.defaultPageSize} category="entertainment"/>} />
                 <Route exact path="/sports" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="sports" country="us" defaultPageSize = {this.defaultPageSize} category="sports"/>} />
                 <Route exact path="/technology" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="technology" country="us" defaultPageSize = {this.defaultPageSize} category="technology" />} />
                 <Route exact path="/health" element={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="health" country="us" defaultPageSize = {this.defaultPageSize} category="health" />} />
                 <Route exact path="/science" element ={<News setProgress = {this.setProgress} apiKey= {this.apiKey} key="science" country="us" defaultPageSize = {this.defaultPageSize} category="science" />} /> */}
          </Routes>
        </Router>
        </div>
      </>
    )
  }
//}

export default App;