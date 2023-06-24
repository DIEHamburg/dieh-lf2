_onInit();

function _onInit () {
    
}

function onPressRegister () {
    let username        = document.getElementById("username").value,
        firma           = document.getElementById("companyName").value,
        firstName       = document.getElementById("firstName").value,
        lastName        = document.getElementById("lastName").value,
        password        = document.getElementById("password").value,
        passwordRepeat  = document.getElementById("passwordRepeat").value,
        path            = "/register";
        data            = {
            username: username,
            firstName: firstName,
            lastName: lastName,
            firma : firma,
            password: password,
            passwordRepeat: passwordRepeat
        };
        
    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
            
            alert(output.message);
        } else {
            console.log(output.message);
            
            alert(output.message);
            removeReg ();
        }
    });
}

function removeReg () {
    document.getElementById("register-home").innerHTML = "";
    insertPageInBox('login-home');
}