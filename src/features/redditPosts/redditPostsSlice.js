import { createSlice , createAsyncThunk} from "@reduxjs/toolkit";

/* 
Cteate a thunk to load hot posts from Reddit 
URL = https://www.reddit.com/hot/
fetch : https://www.reddit.com/hot.json

Data response from Reddit structure:

{
  "kind": "Listing",
  "data": {
    "after": "t3_xxxxx",   // ID bài cuối cùng (phân trang: page tiếp theo)
    "before": null,        // ID bài đầu (nếu có, cho paging backward)
    "children": [          // Mảng các bài post hot
      {
        "kind": "t3",      // "t3" = loại object: post
        "data": {
          "id": "abc123",            // ID bài post
          "subreddit": "reactjs",    // subreddit nơi post được đăng
          "title": "Một bài hot về React",
          "author": "username",
          "score": 512,              // tổng điểm (upvotes - downvotes)
          "ups": 530,
          "downs": 18,
          "num_comments": 120,
          "permalink": "/r/reactjs/comments/abc123/mot_bai_hot_ve_react/",
          "url": "https://link_toi_bai_viet_or_image",
          "created_utc": 1660000000, // thời gian Unix timestamp
          "thumbnail": "https://b.thumbs.redditmedia.com/xyz.jpg",
          "is_self": false,          // true = text post, false = link/media
          "over_18": false           // NSFW hay không
        }
      },
      ...
    ]
  }
}
*/
const getRedditHot = createAsyncThunk(
    "redditPosts/getHotPosts",
    async (arg, thunkAPI) => {
        const {direction, id} = arg;
        let requestURL = "https://www.reddit.com/hot.json";
        // change URL if get hot post when change page (next or previos)
        if ( direction === "before" || direction === "after") {
           requestURL += `?${direction}=${id}`;
        };
        
        try {
             const response = await fetch(requestURL);
             
             if (response.ok !== true) {
                return thunkAPI.rejectWithValue("fail to get data from Reddit");
             }; 

             const data = await response.json();

             return {
                before: data.data.before || null,
                after: data.data.after || null,
                redditPosts: data.data.children
             };


        } catch (error) {
           
            return thunkAPI.rejectWithValue(error.message || "Unknown error") ;
        };
                  
    }
)
//  Create redditPostsSlice to storage loaded post from Reddit:
const redditPostsSlice = createSlice({
    name: "redditPosts",
    initialState: {
        before:null,
        after: null,
        redditPosts: [],
        fetchError:"",
        isGettingHot: false,
        failToGetHot: false,
    },
    reducers: {

    },
    extraReducers: {
        [getRedditHot.pending]: (state) => {
            state.isGettingHot = true;
            state.failToGetHot = false;
        },
        [getRedditHot.fulfilled]: (state, action) => {
            const {before, after, redditPosts} = action.payload;
            state.before = before;
            state.after = after;
            state.redditPosts = redditPosts;
            state.isGettingHot = false;
            state.failToGetHot = false;
        },
        [getRedditHot.rejected]: (state, action) => {
            state.fetchError = action.payload || action.error?.message || "Unknown error";
            state.isGettingHot = false;
            state.failToGetHot = true;
        }

    },

});

export const selectPosts = (state) => {
  return state.redditPosts.redditPosts
};
export default redditPostsSlice.reducer;