import { useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { getRedditPost,selectAllLoadingData, selectPosts } from './features/redditPosts/redditPostsSlice'
import { CompViewPostList } from "./component/CompViewPostList";
import './App.css';
import { Header } from './component/Header';

function App() {
  const [searchText, setSearchText] = useState('');
  const [tryText, setTryText] = useState('');
  const [postData, setPostData] = useState([]);
  const dispatch = useDispatch();
  const didInit = useRef(false);
  const failToGetPost = useSelector((state) => state.redditPosts.failToGetPost);
  const isLoading = useSelector((state) => state.redditPosts.isGettingPost)
  const allPost = useSelector(selectPosts);
// Load hot post at first render:;
useEffect(() => {
  if (didInit.current ) return ;
  didInit.current = true;
  dispatch(getRedditPost());
   
}, [dispatch]) ;
// test code:
if (failToGetPost === false) {
  
  console.log(allPost);
};

// end test code

// apply change of Search input:
  const handleChange =(e) => {
   
    setSearchText(e.target.value);
    setTryText('');

  };
// Search postby text from Reddit function:
  const handleSearch = () => {
   
    setTryText(searchText);
  };

  return (
    <>
      <div className='App'>
        
          <Header  value={searchText} textChange={handleChange} onSearch={handleSearch} />
          <div className='postView'>  
              <div className='postList'>
                {isLoading ? <h1>Loading ....</h1>: <h1>Post list in computer view:</h1>}
                {!failToGetPost && <CompViewPostList  allPost={allPost}  />}
              </div>
              <div className='postDetail'>
                <h1>End: {tryText} </h1>
              </div>
          </div>
          
          
      </div>
    
    </>
  )
}

export default App
