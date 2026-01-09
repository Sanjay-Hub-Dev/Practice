// const express = require('express');
// const app = express();
// const port = 8080;
// const path = require('path');
// const { v4 : uuidv4 } = require('uuid');
// const methodOverride = require('method-override');

// app.use(express.urlencoded({ extended : true }));
// app.use(methodOverride('_method'));

// app.set("view engine" , "ejs");
// app.set("views" , path.join(__dirname , "views"));

// app.use(express.static(path.join(__dirname , "public")));

// let posts = [
//     {
//         id : uuidv4(),
//         username : "Sanjay Dhavanam",
//         content : "This is the content of the first post."
//     },
//     {
//         id : uuidv4(),
//         username : "John Doe",
//         content : "This is the content of the second post."
//     },
//     {
//         id : uuidv4(),
//         username : "Jane Smith",
//         content : "This is the content of the third post."
//     }
// ];

// app.get("/posts" , (req , res) => {
//     res.render("index.ejs" , { posts });
// })

// app.listen(port , ()=> {
//     console.log("Listening to port : 8080");
// })





const express = require('express');
const app = express();
const port = 8080;
const path = require('path');
const { v4 : uuidv4 } = require('uuid');
const methodOverride = require('method-override');

app.use(express.urlencoded({ extended : true }));
app.use(methodOverride('_method'));

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));

const posts = [
    {
        id : uuidv4(),
        username : "Sanjay Dhavanam",
        content : "This is the content of the first post."
    },
    {
        id : uuidv4(),
        username : "John Doe",
        content : "This is the content of the second post."
    },
    {
        id : uuidv4(),
        username : "Jane Smith",
        content : "This is the content of the third post."
    }
]


//Post route
app.get("/posts" , (req , res) => {
    res.render("index.ejs" , { posts });
});

app.get("/posts/:id" , (req , res) => {
    let { id } = req.params;
    let post = posts.find( p => p.id === id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    console.log(post);
    res.render("show.ejs" , { post });
})

app.listen(port , () => {
    console.log("listening port : 8080");
})