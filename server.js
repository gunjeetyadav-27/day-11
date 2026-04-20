const app=require("./src/app")
const mong=require("mongoose")
function connectoDB(){
mong.connect('mongodb+srv://gunjeet_yadav:Sagar272004272004@cluster0.cxeaecw.mongodb.net/day-6')
.then("connected to database")
}

app.listen(3000,()=>{
  console.log("server is running on port 3000")
})


