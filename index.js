const express = require('express')
const app = express()
const db = require('./models')
require('dotenv').config()
app.use(express.json())
const port = process.env.PORT || 2134
const multer = require('multer');
const path = require('path');
const fs = require("fs")

// ===========================Get all users===========
app.use('/public', express.static('public'));

// Configure disk storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    fs.mkdirSync('public', {
      recursive: true,
    });
    return cb(null, "public");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    let ext = file.originalname.substring(
      file.originalname.lastIndexOf("."),
      file.originalname.length
    );
    cb(null, uniqueSuffix + ext);
  },
});

// Initialize multer upload middleware
const upload = multer({ storage: storage });

app.get('/users',async(req,res)=>{
    try {
        let data = await db.Users.findAll()
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
})
app.get('/Staffs',async(req,res)=>{
    try {
        let data = await db.Staffs.findAll()
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
})
app.get('/Basics',async(req,res)=>{
    try {
        let data = await db.Basics.findAll()
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
})


app.get('/users/:id',async(req,res)=>{
    try {
        let data = await db.Users.findOne({where:{id:req.params.id}})
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});
app.get('/customers',async(req,res)=>{
    try {
        let data = await db.Users.findAll()
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});

app.put('/Basics/:id',async(req,res)=>{
    try {
        let data = await db.Basics.update(req.body,{where:{id:req.params.id}})
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});
app.delete('/Basics/:id',async(req,res)=>{
    try {
        let data = await db.Basics.destroy({where:{id:req.params.id}})
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});
app.get('/Basics/:id',async(req,res)=>{
    try {
        let data = await db.Basics.findOne({where:{id:req.params.id}})
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});
app.get('/Staffs/:id',async(req,res)=>{
    try {
        let data = await db.Staffs.findOne({where:{id:req.params.id}})
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});



app.post('/users', upload.single("userAvatar"),async(req,res)=>{
    try {
        req.body.userAvatar = `public/${req.file.filename}`
        let data = await db.Users.create(req.body)
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});
app.post('/Staffs', upload.single("staffsAvatar"),async(req,res)=>{
    try {
        req.body.staffsAvatar = `public/${req.file.filename}`
        let data = await db.Staffs.create(req.body)
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});
app.post('/Customers', upload.single("customersAvatar"),async(req,res)=>{
    try {
        req.body.customersAvatar = `public/${req.file.filename}`
        let data = await db.Customers.create(req.body)
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});
app.post('/Basics',async(req,res)=>{
    try {
        let data = await db.Basics.create(req.body)
        return res.status(200).json({data})
    } catch (error) {
       console.log(error) 
    }
});
app.listen(port,()=>{
    console.log(`server running on ${port}`)
})


