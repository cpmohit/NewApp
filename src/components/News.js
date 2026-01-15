import React, { useEffect, useState } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";

//export class News extends Component {

const News = (props) => {

    const [article, setArticle] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalarticles, setTotalarticles] = useState(0);
   // const [nxtbtndisable, setNxtbtndisable] = useState(false);  

    // static defaultProps = {
    //   country: 'in',
    //   category: 'science',
    //   defaultPageSize: 10,
    // }

    // static propTypes = {
    //   category: PropTypes.string,
    //   defaultPageSize: PropTypes.number
    // }
    
  
    // constructor(props){
    //   super(props);
      
    //   this.state= {
    //       article: [],
    //       loading: true,
    //       page:1,
    //       totalarticles:0,
    //       nxtbtndisable:false
    //   }

    //   document.title = `NewsMonkey - ${this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)}`;
    // }

      const updateNews = async ()=>{
        console.log("hanuman");
        props.setProgress(0);
        let url =`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.defaultPageSize}`;      
        console.log(url);
        let data = await fetch(url);
        props.setProgress(30);
        setLoading(true);
        let parseData = await data.json();
        props.setProgress(50);
        setArticle(parseData.articles);
        setTotalarticles(parseData.totalResults);
        setLoading(false);
        props.setProgress(100);
      };

    // async updateNews(){
    //     console.log("hanuman");
    //     this.props.setProgress(0);
    //     let url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.defaultPageSize}`;
    //     console.log(url);
    //     let data = await fetch(url);
    //     this.props.setProgress(30);
    //     this.setState({loading:true});
    //     let parseData = await data.json();
    //     this.props.setProgress(50);
    //     this.setState({article: parseData.articles, totalarticles:parseData.totalResults, loading:false});
    //     this.props.setProgress(100);
    // }

    useEffect(() => {
       document.title = `NewsMonkey - ${props.category.charAt(0).toUpperCase() + props.category.slice(1)}`;
       updateNews();
    }, []);

    // async componentDidMount(){
    //     this.updateNews();
    // }

    // const handlePrevClick = async ()=>{
    //     updateNews();
    //     setPage(page - 1);
    //     setNxtbtndisable(false);
    //      //this.updateNews();
    //     //this.setState({page: this.state.page-1, nxtbtndisable:false});
    // }
    
  // const  handleNextClick = async ()=>{
  //     console.log("next");
  //     console.log(page+1 +'>=' +Math.ceil(totalarticles/props.defaultPageSize));
  //     //console.log(this.state.page+1 +'>=' +Math.ceil(this.state.totalarticles/this.props.defaultPageSize));
  //     if(page+1 >= Math.ceil(totalarticles/props.defaultPageSize)){
  //     //if(this.state.page+1 >= Math.ceil(this.state.totalarticles/this.props.defaultPageSize)){
  //             console.log("no more pages");
  //             setNxtbtndisable(true);
  //           //   this.setState({
  //           //   nxtbtndisable:true
  //           // });
  //     }else {
        
  //         updateNews();
  //         setPage(page + 1);
  //         setNxtbtndisable(false);
  //           //this.updateNews();
  //         //this.setState({ page: this.state.page+1, nxtbtndisable:false});
  //      }
  // }

  const fetchMoreData = async () => {
        

  
        let url =`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=48900e9536544787b1843dce24ac7c3f&page=${page+1}&pageSize=${props.defaultPageSize}`;
       
        console.log(url);
        setPage(page + 1);  
        let data = await fetch(url);    
        setLoading(true);
        let parseData = await data.json();
        setArticle(article.concat(parseData.articles));
        setTotalarticles(parseData.totalResults);
        setLoading(false);  
  } 

  //  fetchMoreData = async () => {
  //   //setTimeout(() => {
  //     this.setState({ page: this.state.page+1});
     
  //      let url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=48900e9536544787b1843dce24ac7c3f&page=${this.state.page}&pageSize=${this.props.defaultPageSize}`;
  //       console.log(url);
  //       let data = await fetch(url);
  //       this.setState({loading:true});
  //       let parseData = await data.json();
  //       this.setState({article: this.state.article.concat(parseData.articles), totalarticles:parseData.totalResults, loading:false});

  //   //}, 1500);
  // };

  //render() {
    return (
      <div className="container my-3">
        <h1 className="text-center" style={{margin: '65px 0px'}}>NewsMonkey - Top Headlines on - {props.category.charAt(0).toUpperCase() + props.category.slice(1)}</h1>

        {/* <h1 className="text-center">NewsMonkey - Top Headlines on - {this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)}</h1> */}
        
        {loading && <Spinner/>}
        {/* {this.state.loading && <Spinner/>} */}
        
        <InfiniteScroll dataLength={article.length} //This is important field to render the next data
          next={fetchMoreData}
          hasMore={article.length !== totalarticles}
          loader={<Spinner/>}
        >
        {/* <InfiniteScroll
          dataLength={this.state.article.length === undefined ? 0 : this.state.article.length} //This is important field to render the next data
          next={this.fetchMoreData}
          hasMore={this.state.article.length !== this.state.totalarticles}
          loader={<Spinner/>}
        > */}
        <div className="container">
          <div className="row">
                        {
                        // !this.state.loading && this.state.article?.map((news) => {
                        
                          article.map((news) => {
                            return  <div className="col-md-4"  key={news.url}>
                                          <NewsItem
                                          title={news.title === null ? " " : news.title.slice(0,44) }
                                          description= {news.description === null ? " " : news.description.slice(0,88)}
                                          imageUrl= {news.urlToImage === null ? " " : news.urlToImage } 
                                          newsUrl = {news.url === null ? " " : news.url }
                                          />
                                      </div>
                          })
                      }
         
                        {/* this.state.article?.map((news) => {
                            return  <div className="col-md-4"  key={news.url}>
                                          <NewsItem
                                          title={news.title === null ? " " : news.title.slice(0,44) }
                                          description= {news.description === null ? " " : news.description.slice(0,88)}
                                          imageUrl= {news.urlToImage === null ? " " : news.urlToImage }
                                          newsUrl = {news.url === null ? " " : news.url }
                                          />
                                      </div>
                          })
                      } */}
          </div>
        </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between">
          <button disabled={this.state.page<=1} type="button" className="btn btn-dark" onClick={this.handlePrevClick}>&larr;	Previous</button>
          <button disabled={this.state.nxtbtndisable === true} type="button" className="btn btn-dark" onClick={this.handleNextClick}>&rarr;	Next</button>
        </div> */}
    </div>
    );
  //}
}

   News.defaultProps = {
      country: 'in',
      category: 'science',
      defaultPageSize: 10,
    }

    News.propTypes = {
      category: PropTypes.string,
      defaultPageSize: PropTypes.number
    }
  

export default News;