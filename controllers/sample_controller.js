const util = require('./util');

const handleSampleResponse = (req) => {

    console.log(req.body);
    let tag = req.body.fulfillmentInfo.tag;
    let message = [];
    let mod10pass = 'false';
    console.log('the tag value is : ' +tag);

    if(tag==='sampleResponse'){
        message = ['Webhook response active', 'this is a sample response']
    }else if(tag==='mod10check'){
        let param = req.body.sessionInfo.parameters.card_no;
        if(param.substring(0,2)==='65'){
            mod10pass = 'true';
            message = ['mod10 is successful']
        }
    }else{
        message = ['Webhook response active']
    }

    return util.formatResponseForDialogflow(
        message,
        '', //session
        '', //target flow
        '' //target page
    );
};

module.exports = {
    handleSampleResponse
};