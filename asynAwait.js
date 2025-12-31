/*async function asyncAwaitSample() {
    
    var promise = new Promise((asyncAwait)=>{
        setTimeout(()=>{
            asyncAwait("this is a sample example of asynAwait")
            
        },10);
    
    });
    console.log(await promise);
}
asyncAwaitSample()*/
//instagram example
//kind of  and like post
var like = async ()=>{
    let lik = true
    return new Promise((LikingPost,unLikingPost)=>{
        if(lik){
            LikingPost("your post is liked by this user")
        }
        else{
            unLikingPost("your post is unliked by this user")
        }
    })

}

//sharing post
var share = async()=>{
    let shar = true;
    return new Promise((sharePost,unsharePost)=>{
    if(shar){
        sharePost("post created")
    }
        else{
            unsharePost("post deleted")
        }
    })
    
 
}

//creating the post
var post = async()=>{
    let create = true 
    let post = new Promise((createPost,deletePost)=>{
    if(create){
        createPost("post created")
    }
        else{
            deletePost("post deleted")
        }
    });
    var [posting,liking,sharing] = await Promise.all([post,like(),share()])
    console.log(posting);
    console.log(liking);
    console.log(sharing);
};
post()

