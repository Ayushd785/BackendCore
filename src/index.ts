import express , {Application} from "express";
import dotenv from "dotenv"
dotenv.config()




const app: Application = express();  // must do line in typescript projects

app.use(express.json());

app.get("/",(req,res)=>{
    res.status(200).json({
        msg:"Backend is running well and good"
    })
})

const startServer = async()=>{
    try{
        app.listen(3000,()=>{
            console.log("backend is running on port 3000");
        })
    }catch(err){
        console.log("unexpected error get caught",err);
    }
}


startServer();