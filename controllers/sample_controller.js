const util = require('./util');

const handleSampleResponse = (req) => {

    console.log(req.body);
    let session = req.body.sessionInfo.session;
    let tag = req.body.fulfillmentInfo.tag;
    let message = [];
    let mod10pass = 'false';
    let authentication_flag = 'false';
    
    console.log('the tag value is : ' +tag);

    if(tag==='sampleResponse'){
        message = ['Webhook response active', 'this is a sample response']
    }else if(tag==='mod10check'){
        let param = req.body.sessionInfo.parameters.card_no;
        if(param.substring(0,2)==='65'){
            mod10pass = 'true';
            message = ['From webhook : valid account number']
        }else{
             message = ['From webhook : invalid account number']
        }
    }else if(tag==='validatePwd'){
        let param = req.body.sessionInfo.parameters.psk;
        if(param==='1212'){
            message = ['From webhook : Authorised user'];
            authentication_flag = 'true'
        }else{
            message = ['From webhook : Authentication fail']
        }
    }else if(tag==='getBalance'){
         message = ['From webhook : Your outstanding balance as of today is 590$']
    }
    else{
        message = ['Webhook response active']
    }
    let parameters = {
        "mod10pass" : mod10pass,
        "authentication_flag" : authentication_flag
    }

    return util.formatResponseForDialogflow(
        message,
        {
            session : session,
            parameters : parameters
        }, //session
        '', //target flow
        '' //target page
    );
};

module.exports = {
    handleSampleResponse
};