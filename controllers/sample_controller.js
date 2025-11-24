const util = require('./util');

const handleSampleResponse = (req) => {

    console.log(req.body);
    let tag = req.body.fulfillmentInfo.tag;
    console.log('the tag value is : ' +tag);

    return util.formatResponseForDialogflow(
        [
            'This is a sample response from webhook.',
            'Your outstanding balance as of today is 754 dollars'
        ],
        '',
        '',
        ''
    );
};

module.exports = {
    handleSampleResponse
};