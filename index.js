const { response } = require("express");
const express=require("express")
const bodyParser = require('body-parser');
const cors = require('cors')
const app=express()
const mongoose=require("mongoose")
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
mongoose.set('strictQuery', true);


mongoose.connect("mongodb://localhost:27017/newdata"
,{useNewUrlParser:true,useUnifiedTopology:true}
,(err)=>{
    if(!err)
     {
        console.log("server connected to database")
     }else{
         console.log("error")
     }
})
//SCHEMA
 const sch={
     id:Number,
     name:String,
     email:String,
     age:Number,
     gender:String,
     mobile:Number,
     location:String,
     designation:String,
     department:String,
     salary:Number,
     joiningdate:String
 }
 const monmodel=mongoose.model("demo11",sch)

//post
app.post("/post",async(req,res)=>{
    console.log("inside post function",req.body.name)
    const data=new monmodel({
        id:req.body.id,
        name:req.body.name,
        email:req.body.email,
         age:req.body.age,
         gender:req.body.gender,
         mobile:req.body.mobile,
         location:req.body.location,
         designation:req.body.designation,
         department:req.body.department,
         salary:req.body.salary,
         joiningdate:req.body.joiningdate
    });
    
     const val=await data.save();   
     res.json(val);
    })
    app.get("/getAllData", function(req, res) {
        monmodel.find({}, function(err, data) {
          if (err) {
            console.log(err);
            res.status(500).send();
          } else {
            res.send(data);
          }
        });
      });
    //   search
   
    //fetch get
  app.get('/fetch/:id',function(req,res){
     fetchid=req.params.id;
     monmodel.find(({id:fetchid}),function(err,val){
         res.send(val);
    })
})
//put
 app.put("/update/:id",async(req,res)=>{
     let upid=req.params.id;
    let upname=req.body.name;
    let upemail=req.body.email;
    let upage=req.body.age;
    let upgender=req.body.gender;
    let upmobile=req.body.mobile;
    let uplocation=req.body.location;
    let updesignation=req.body.designation;
    let updepartment=req.body.department;
    let upsalary=req.body.salary;
    let upjoiningdate=req.body.joiningdate;
    monmodel.findOneAndUpdate({id:upid},{$set:{name:upname,age:upage,email:upemail,gender:upgender,mobile:upmobile,location:uplocation,designation:updesignation,department:updepartment,salary:upsalary,joiningdate:upjoiningdate}},{new:true},(err,data)=>{
        if(data==null)
         {
             res.send("nothing found")
         }else{
             res.send(data)
        }
    })
})
//delete
 app.delete('/del/:id',function(req,res){
     let delid=req.params.id;
     monmodel.findOneAndDelete(({id:delid}),function(err,docs){
         res.send(docs);
        })
})

app.listen(3001,()=>{
    console.log("server started")
})