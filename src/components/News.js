import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {

    static defaultProps = {
      country: 'in',
      category: 'science',
      defaultPageSize: 10,
    }

    static propTypes = {
      category: PropTypes.string,
      defaultPageSize: PropTypes.number
    }
  
    constructor(props){
      super(props);
      
      this.state= {
          article: [],
          loading: true,
          page:1,
          totalarticles:0,
          nxtbtndisable:false
      }

      document.title = `NewsMonkey - ${this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)}`;
    }

    async updateNews(){
        console.log("hanuman");
        this.props.setProgress(0);
        let url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.defaultPageSize}`;
        console.log(url);
        let data = await fetch(url);
        this.props.setProgress(30);
        this.setState({loading:true});
        let parseData = await data.json();
        this.props.setProgress(50);
        this.setState({article: parseData.articles, totalarticles:parseData.totalResults, loading:false});
        this.props.setProgress(100);
    }
  
    async componentDidMount(){
        this.updateNews();
    }

    handlePrevClick = async ()=>{
        this.updateNews();
        this.setState({page: this.state.page-1, nxtbtndisable:false});
    }
    
    handleNextClick = async ()=>{
  
      console.log(this.state.page+1 +'>=' +Math.ceil(this.state.totalarticles/this.props.defaultPageSize));
      
      if(this.state.page+1 >= Math.ceil(this.state.totalarticles/this.props.defaultPageSize)){
              console.log("no more pages");
              this.setState({
              nxtbtndisable:true
            });
      }else {
          this.updateNews();
          // let url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=48900e9536544787b1843dce24ac7c3f&page=${this.state.page + 1 }&pageSize=${this.props.defaultPageSize}`;
          // console.log(url);
          // let data = await fetch(url);
          // this.setState({loading:true});
          // let parseData = await data.json();
          //this.setState({ article: parseData.articles, page: this.state.page+1, nxtbtndisable:false, loading:false });
          this.setState({ page: this.state.page+1, nxtbtndisable:false});
       }
  }

   fetchMoreData = async () => {
    //setTimeout(() => {
      this.setState({ page: this.state.page+1});
     
       let url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=48900e9536544787b1843dce24ac7c3f&page=${this.state.page}&pageSize=${this.props.defaultPageSize}`;
        console.log(url);
        let data = await fetch(url);
        this.setState({loading:true});
        let parseData = await data.json();
        this.setState({article: this.state.article.concat(parseData.articles), totalarticles:parseData.totalResults, loading:false});

    //}, 1500);
  };

  render() {
    return (
      <div className="container my-3">
        <h1 className="text-center">NewsMonkey - Top Headlines on - {this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)}</h1>
        {this.state.loading && <Spinner/>}
        
        <InfiniteScroll
          dataLength={this.state.article.length === undefined ? 0 : this.state.article.length} //This is important field to render the next data
          next={this.fetchMoreData}
          hasMore={this.state.article.length !== this.state.totalarticles}
          loader={<Spinner/>}
        >
        <div className="container">
          <div className="row">
                        {
                        // !this.state.loading && this.state.article?.map((news) => {
                        this.state.article?.map((news) => {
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
          </div>
        </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between">
          <button disabled={this.state.page<=1} type="button" className="btn btn-dark" onClick={this.handlePrevClick}>&larr;	Previous</button>
          <button disabled={this.state.nxtbtndisable === true} type="button" className="btn btn-dark" onClick={this.handleNextClick}>&rarr;	Next</button>
        </div> */}
    </div>
    );
  }
}

export default News;