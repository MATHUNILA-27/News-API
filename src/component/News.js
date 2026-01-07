import React, { useState , useEffect } from 'react'
import NewsItem from './NewsItem';


const News = ({category}) => {
   //Create a state to store the news articles
   const [articles,setArticles]= useState([]);

   //UseEffect runs when the category changes
   useEffect(() =>{
         //Fetch A
         fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=269b5bd6275a4d48beabcdcf790a32a6`)
         .then(res => res.json())
         .then(data => {
            setArticles(data.articles || []);
         });
   },[category]);

  return (
    <div><p>{category}News</p>
        <div style={{display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "15px"
        }}>
            {/* Looping through Articles */}
            {articles.map((news,index)=>(
              <NewsItem 
              key={index}
              title={news.title}
              description={news.description}
              image={news.urlToImage}
              url={news.url}
              />
            ))}

        </div>
    </div>
  )
}

export default News