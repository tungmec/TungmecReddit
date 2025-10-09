import React from "react";

export function CompViewPostList(props){
    const {allPost} = props;
    console.log(`Post list data : ${allPost}`);
    return (
        <div>
              {allPost.map((post) => {
                  const data = post.data;
                  const isText = data.is_self;
                  const isVideo = data.is_video;
                  const isImage = data.post_hint === "image" || data.url?.match(/\.(jpg|png|gif)$/);
                  const isLink = !isText && !isVideo && !isImage;

                  return ( 

                    <div className='postItem' key= {data.id}> 
                      <h3><strong>{data.title}</strong></h3>
                      <br />
                      { isText && <p className='itemSelfText' >{data.selftext}</p>}
                      {isVideo && (
                        <video
                          className='itemMedia'
                          controls
                          width="100%"
                            src={
                              data.media?.reddit_video?.fallback_url || 
                              data.secure_media?.reddit_video?.fallback_url
                            }
                        />
                      )}
                      {isImage && (
                        <img
                          src={data.url}
                          alt={data.title}
                         className = 'itemMedia' 
                        />
                      )}

                      {isLink && (
                        <a href={data.url} target="_blank" rel="noreferrer">
                          {data.url}
                        </a>
                      )}

                      <br />
                    </div>
                  )
                })}
        </div>
    )

}
