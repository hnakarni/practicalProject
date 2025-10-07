const Admin = require('../models/Admin');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');

module.exports.logout = async (req,res) =>{
    try{
        req.session.destroy(function(err){
            if(err){
                console.log(err);
                return false;
            }
            return res.redirect('/');
        })
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}

module.exports.SignIn = (req,res) =>{
        try{
            if(req.isAuthenticated()){
                return res.redirect('/dashboard');
            }
            else{
                return res.render('SignIn');
            }
        }
        catch(err){
            console.log(err);
            return res.render('SignIn');
        }
}

module.exports.checkLogin = async (req,res) =>{
    try{
        req.flash('success',"Login Successfully !!");
        return res.redirect('/dashboard');
    }   
    catch(err){
        console.log("something wrong");
        return res.redirect('back');
    }
}


module.exports.dashboard = async (req,res) =>{
    try{
        
        return res.render('dashboard');
    }
    catch(err){
        console.log("something wrong");
        return res.redirect('back');
    }
    
}

module.exports.add_admin = async (req,res) =>{
    try{
        return res.render('add_admin');       
    }
    catch(err){
        console.log("something wrong");
        return res.redirect('/');
    }
}


module.exports.changePassword = async (req,res) =>{
    try{ 
        return res.render('changePassword'); 
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}

module.exports.checkChangePassword = async (req,res) =>{
     try{
        let oldPass =req.user.password;
        let adminId = req.user.id;
        console.log(req.body);

        if(oldPass==req.body.currentPass){
            if(req.body.currentPass !=  req.body.newPass){
                if(req.body.newPass == req.body.confirmPass){
                    let adminData = await Admin.findByIdAndUpdate(adminId,{password : req.body.newPass});
                    if(adminData){
                        return res.redirect('/logout');
                    }
                    else{
                        console.log("Something wrong");
                    }
                }
                else{
                    console.log("New and Confirm password not match");
                }
            }
            else{
                console.log("new & current password must be differents");
            }
        }
        else{
            console.log("Current Password not match");
        }
        return res.redirect('back');
     }
     catch(err){
        console.log(err);
        return res.redirect('back');
     }
}


module.exports.profile = async (req,res) =>{
    try{
        
        return res.render('profile');
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}


module.exports.view_admin = async (req,res) =>{
    try{
        let adminRecord = await Admin.find({});
        if(adminRecord){
            return res.render('view_admin',{
                adminRecord
            });
        }
        else{
            return res.render('view_admin',[]);
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}

module.exports.insertAdminData = async (req,res) =>{
    try{
        req.body.name = req.body.fname+" "+req.body.lname;
        req.body.avatar ='';
        if(req.file){
            req.body.avatar = Admin.adPath+"/"+req.file.filename;
        }
    
        let adminRecord = await Admin.create(req.body);
        if(adminRecord){
            console.log("Admin Record Inserted");
            req.flash('success',"Admin Record Inserted Successfully")
            return res.redirect('back');
        }
        else{
            console.log("Error in Inserting Admin Record");
            req.flash('error',"Error in Inserting Admin Record");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        req.flash('error',"Something wrong");
        return res.redirect('back');
    }
}



module.exports.deleteStudent = async (req,res) =>{
    try{    
        let adminId = req.params.adId;
        let adminData = await Admin.findById(adminId);
        if(adminData){
            let imgPath = path.join(__dirname,"..",adminData.avatar);
            try{
                await fs.unlinkSync(imgPath);
            }
            catch(err){
                console.log(err);
            }

            let deleteStudent = await Admin.findByIdAndDelete(adminId);
            if(deleteStudent){
                console.log("Record Deleted Successfully");
                req.flash('success',"Record Deleted Successfully!!");
                return res.redirect('back');
            }
            else{
                console.log("Error in Deleting Student Record");
                req.flash('error',"Error in Deleting Student Record");
                return res.redirect('back');
            }
        }
        else{
            req.flash('error',"Admin Record not found");
            console.log("Admin Record not found");
            
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        
        req.flash('error',"Something wrong");
        return res.redirect('back');
    }
}


module.exports.updateStudent = async (req,res) =>{
    try{
        let adminId = req.query.adminId;
        let oldAdminData = await Admin.findById(adminId);
        console.log(oldAdminData);
        if(oldAdminData){
            return res.render('edit_admin',{
                oldAdminData
            })
        }
        else{
            console.log("Record not found");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}


module.exports.editAdminData = async (req,res) =>{
    try{
        let adminId = req.params.adminId;
        let oldAdminData = await Admin.findById(adminId);
        req.body.name = req.body.fname+" "+req.body.lname;
        if(oldAdminData){
            if(req.file){
                let imgPath = path.join(__dirname,'..',oldAdminData.avatar);
                try{
                    await fs.unlinkSync(imgPath);
                }
                catch(err){
                    console.log(err);
                }

                req.body.avatar = Admin.adPath+"/"+req.file.filename;
            }
            else{
                req.body.avatar = oldAdminData.avatar;
            }

            let newAdminData = await Admin.findByIdAndUpdate(adminId,req.body);
            let updateAdminData = await Admin.findById(adminId);
            res.cookie('admin',updateAdminData);
            if(newAdminData){
                console.log("adminRecord Updated ");
                return res.redirect("/view_admin");
            }
            else{
                console.log("Something wrong");
                return red.redirect('back');
            }
        }
        else{
            console.log("Record not found");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}

module.exports.verifyEmail = async (req,res) =>{
    try{
        return res.render('forget_password/verifyEmail');
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}

module.exports.checkemailforget = async (req,res) =>{
    try{
        // console.log(req.body);
        let checkEmail = await Admin.findOne({email:req.body.email});
        if(checkEmail){
            const transporter = nodemailer.createTransport({
                host: "smtp.gmail.com",
                port: 587,
                secure: false, // Use `true` for port 465, `false` for all other ports
                auth: {
                  user: "rwn2developerfaculty@gmail.com",
                  pass: "otzptmgixqpstxbv",
                },
              });

              let OTP = Math.floor(Math.random()*999999);
              res.cookie('otp',OTP);
              res.cookie('email',req.body.email);
              const info = await transporter.sendMail({
                from: '<rwn2developerfaculty@gmail.com>', // sender address
                to: req.body.email, // list of receivers
                subject: "OTP from Website", // Subject line
                text: "your OTP", // plain text body
                html: `<b>Your OTP is Below : ${OTP}</b>
                        <p>This is OTP from my website<p>`, // html body
              });
              if(info.messageId){
                console.log("Email sent");
                return res.redirect("/otp_page");
              }
              else{
                console.log("Email not sent");
                return res.redirect('back');
              }
        }
        else{
            console.log("email is not verify");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}

module.exports.otp_page = async (req,res) =>{
    try{
        return res.render('forget_password/otp_page');
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}


module.exports.verifyOTP = async (req,res) =>{
    try{
        console.log("admin otp:"+req.body.adminOtp);
        console.log("developer:"+req.cookies.otp);
        if(req.body.adminOtp == req.cookies.otp){
            return res.redirect('/addNewPasswordPage');
        }
        else{
            console.log("OTP not match");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}

module.exports.addNewPasswordPage = async (req,res) =>{
    try{
        return res.render('forget_password/addNewPassword');
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}

module.exports.updatePassword = async (req,res) =>{
    try{
        console.log(req.body);
        let email = req.cookies.email;
        if(req.body.npass == req.body.cpass){
            let checkEmail = await Admin.findOne({email:email});
            if(checkEmail){
                let updPass = await Admin.findByIdAndUpdate(checkEmail.id,{password:req.body.npass});
                if(updPass){
                    res.clearCookie('otp');
                    res.clearCookie('email');
                    return res.redirect('/logout');
                }
                else{
                    console.log("Password not updated");
                    return res.redirect('back');
                }
            }
            else{
                console.log("Invalid email");
                return res.redirect('back');
            }
        }
        else{
            console.log("New and Confirm password not match");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}