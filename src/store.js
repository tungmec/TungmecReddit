import { configureStore } from "@reduxjs/toolkit";
import redditPostsReducer from './features/redditPosts/redditPostsSlice.js';

const store = configureStore({
    reducer: {
        redditPosts: redditPostsReducer,
    },
});
export {store};