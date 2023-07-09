function newOrder() {
    let path            = "/order";
        data            = {
            uuid: 0
        };
        
    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            alert(output.message);
        } else {
            if (!window.diehNewCustOrder) {
                window.diehNewCustOrder = "";
            }
            // window.diehNewCustOrder = output.data;
            let expireDate = new Date();

            expireDate.setDate(expireDate.getDate() + 1);
            location.href = "order?id=" + output.data[0].bestellungID;
        }
    });
}