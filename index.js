import express from "express"
import bodyParser from "body-parser"

import users from "./routes/users.js"// users  refer to defined user routes
const app = express()
const PORT=5000;
app.use(bodyParser.json());

app.use("/users",users);

app.listen(PORT, () => {console.log(`Server Running on port http://localhost:${PORT}`)});

app.get("/",(req, res)=>{
    res.send("This is the home page guys 😉")
})