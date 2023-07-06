_onInit();

function _onInit () {
    
}
function onlogin () {
    document.getElementById('logDialog').showModal();
}

function onLogDialogClose() {
    onDialogClose('logDialog');
}
function onRegDialogClose() {
    onDialogClose('regDialog');
}
function switchToReg() {
    onDialogClose('logDialog');
    document.getElementById('regDialog').showModal();
}
function switchToLog() {
    onDialogClose('regDialog');
    document.getElementById('logDialog').showModal();
}
function onPressLogin () {
    let username        = document.getElementById("username").value,
        password        = document.getElementById("password").value,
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
            
            onDialogClose('logRegDialog');
            alert(output.message);
        }
    });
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