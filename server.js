const express = require("express")
const app = express()
app.use(express.static("frontend"));

const port = process.env.PORT || 3000;

app.listen(port, function(){
    console.log("server is running on http://localhost:"+port)
})