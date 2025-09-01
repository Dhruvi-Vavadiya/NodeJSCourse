 const usernamecontroller =(req,res)=>{
    const uname = req.params.username;
    res.send(`<h1>Hello ${uname}, welcome to express server</h1>`); 
};

 const searchController = (req,res)=>{
    const keyword = req.query.q;
    res.send(`<h1>Search results for ${keyword}</h1>`);
};

module.exports = {usernamecontroller,searchController };
