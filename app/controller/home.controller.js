_onInit();

function _onInit () {
    
}
function onlogin () {
    document.getElementById('logDialog').showModal();
}

function onLogDialogClose() {
    onDialogClose('logDialog');
    document.getElementById("usernameLog").value = "";
    document.getElementById("passwordLog").value = "";
}
function onRegDialogClose() {
    onDialogClose('regDialog');
    document.getElementById("usernameReg").value        = "";
    document.getElementById("companyNameReg").value     = "";
    document.getElementById("firstNameReg").value       = "";
    document.getElementById("lastNameReg").value        = "";
    document.getElementById("passwordReg").value        = "";
    document.getElementById("passwordRepeatReg").value  = "";
}
function switchToReg() {
    onLogDialogClose();
    document.getElementById('regDialog').showModal();
}
function switchToLog() {
    onRegDialogClose();
    document.getElementById('logDialog').showModal();
}
function onPressLogin () {
    let username        = document.getElementById("usernameLog").value,
        password        = document.getElementById("passwordLog").value,
        path            = "/login";
        data            = {
            username, password
        };

    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
            alert(output.message);
        } else {
            let expireDate = new Date();

            expireDate.setDate(expireDate.getDate() + 7);
            console.log(output.message);
            document.cookie = "token=" + output.token + "; expires=" + expireDate;
            
            onLogDialogClose();
            alert(output.message);
        }
    });
}
function onPressRegister () {
    let username        = document.getElementById("usernameReg").value,
        firma           = document.getElementById("companyNameReg").value,
        firstName       = document.getElementById("firstNameReg").value,
        lastName        = document.getElementById("lastNameReg").value,
        password        = document.getElementById("passwordReg").value,
        passwordRepeat  = document.getElementById("passwordRepeatReg").value,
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
            onRegDialogClose();
        }
    });
}