function myfunc(){

    let pTag=document.getElementById("default");


    let nam=document.getElementById("name1").value;
    let mail=document.getElementById("mail2").value;    
    let Dob=document.getElementById("dob4").value;
    
    let mobile=document.getElementById("mob5").value;           
    let addrs=document.getElementById("text").value;
   let skill=document.getElementById("inlineCheckbox1").checked||document.getElementById("inlineCheckbox2").checked||document.getElementById("inlineCheckbox3").checked||document.getElementById("inlineCheckbox4").checked;
   let group=document.getElementById("grp").value;
    let country=document.getElementById("c3").value;
   let gen=document.getElementById("radioDefault1").checked||document.getElementById("radioDefault2").checked;
   let city=document.getElementById("city").value;
   
   let pass1= document.getElementById("pswd").value;
   let pass2= document.getElementById("pswd2").value;

   document.getElementById("default").innerHTML="";
   document.getElementById("name").innerHTML="";
    document.getElementById("mail").innerHTML="";
    document.getElementById("dob").innerHTML="";
    document.getElementById("mobile").innerHTML="";
    document.getElementById("addrss").innerHTML="";
    document.getElementById("skilll").innerHTML="";
    document.getElementById("grpp").innerHTML="";
    document.getElementById("country").innerHTML="";
    document.getElementById("gen").innerHTML="";
    document.getElementById("select").innerHTML="";
    document.getElementById("pass").innerHTML="";
    document.getElementById("pass1").innerHTML="";
    document.getElementById("pass2").innerHTML="";



let specialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;

if(nam.length<3){                   //name validation
    document.getElementById("name").innerHTML="Enter a name(atleast 3 characters)";
    return ;
}
else if(/[0-9]/.test(nam)){
    document.getElementById("name").innerHTML="Enter name without numbers";
    return ;
}
else if(nam[0]!=nam[0].toUpperCase()){
       document.getElementById("name").innerHTML="First letter has to be capital";
        return ;
    
}
else if(specialChars.test(nam)){
    document.getElementById("name").innerHTML="Enter without special characters";
    return ;
}
else{
   document.getElementById("name").innerHTML="";
    
}
    


let mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

if(mail.match(mailformat)){
        pTag=document.getElementById("mail");
        pTag.innerHTML="";
}
else{
        pTag=document.getElementById("mail");
        pTag.innerHTML="You have entered an invalid email address!";
        return;
}   


     
     
//let password=  /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,20}$/;
     if(pass1.length<1){
            pTag=document.getElementById("pass1");
            pTag.innerHTML="Password cannot be empty";
            return ;
        }
    
    else if(!/[A-Z]/.test(pass1)){
    document.getElementById("pass1").innerHTML="Enter atleast one uppercase letter";
    return ;
    }
    else if(!/[a-z]/.test(pass1)){
        document.getElementById("pass1").innerHTML="Enter atleast one lowercase letter";
        return ;
        }
    else if(!/[0-9]/.test(pass1)){
        document.getElementById("pass1").innerHTML="Enter atleast one digit";
        return ;
    }
    else if(!/[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/`~]/.test(pass1)){
         document.getElementById("pass1").innerHTML="Enter atleast one special character";
        return ;
    }  
    else if(pass2.length<1){
            pTag=document.getElementById("pass2");
            pTag.innerHTML="Confirm Password cannot be empty";
            return ;
    }
    else if(pass1!=pass2){
            pTag=document.getElementById("pass");
            pTag.innerHTML="Passwords do not match";
            return ;
        }
    else{
            pTag=document.getElementById("pass");
            pTag.innerHTML="";
            document.getElementById("pass1").innerHTML="";
            document.getElementById("pass2").innerHTML="";
        }



if(isNaN(mobile)||mobile.length!=10){             //mobile number validation    
    document.getElementById("mobile").innerHTML="enter mobile number";
    return ;
}
else if(mobile[0]<6){
    document.getElementById("mobile").innerHTML="invalid mobile number";
    return ;
}
else{
    document.getElementById("mobile").innerHTML="";
    
}



let date=new Date(Dob);
let today = new Date("01-01-2015");

if(date<today){
        pTag=document.getElementById("dob");
        pTag.innerHTML="";
}
else{
        pTag=document.getElementById("dob");
        pTag.innerHTML="Enter valid date of birth";
        return ;
}


if(!isNaN(country)){                //country validation    
    document.getElementById("country").innerHTML="Enter country name ";
    return ;
}
else{
    document.getElementById("country").innerHTML="";
    
}



if(addrs.length<1){         //address validation    
    document.getElementById("addrss").innerHTML="Enter address ";
    return ;
}
else{
    document.getElementById("addrss").innerHTML="";
    
}


if(city<1){                      //city validation 
    document.getElementById("select").innerHTML="Please select";
    return ;
}
else{
    document.getElementById("select").innerHTML="";
    
}


if(group<1){              //group validation    
    document.getElementById("grpp").innerHTML="Please select one option";
    return ;
}
else{
    document.getElementById("grpp").innerHTML="";
    
}

if(!skill){                         //skill validation
    document.getElementById("skilll").innerHTML="Select a skill";
    return ;
}
else{
    document.getElementById("skilll").innerHTML="";
}


if(!gen){                                   //gender validation
   
    document.getElementById("gen").innerHTML="Select a option";
     return ;
}
else{
    document.getElementById("gen").innerHTML="";
    
}   
let mod=document.getElementById("exampleModal");
     let sri=new bootstrap.Modal(mod);

     sri.show();

}