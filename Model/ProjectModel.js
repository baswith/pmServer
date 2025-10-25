const mongoose=require('mongoose')

const projectSchema=new mongoose.Schema({
    projectID:{
        type:Number,
        required:true,
        unique:true
        
    },
    projectName:{
        type:String,
        required:true
    },
    projectManager:{
        type:String,
        required:true
    },
    teamMembers:{
        type:String,
        required:true
    },
    startDate:{
        type:Date,
        required:true
    },
    endDate:{
        type:Date,
        required:true
    },
    status:{
        type:String,
        required:true
    },
    budget:{
        type:Number,
        required:true
    }
})

const projectDetails=mongoose.model("projectDetails",projectSchema)

module.exports=projectDetails