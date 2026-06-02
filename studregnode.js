var express = require('express');
var app = express();

app.get('/', function (req, res) {
    res.sendFile(__dirname + "/stud.html");
});

app.get('/process_get', function (req, res) {

    var response = {
        stud_name: req.query.sname,
        stud_contact: req.query.scon,
        stud_gender: req.query.g,
        stud_address: req.query.sadd,
        stud_hobbies: req.query.shob,
        stus_skillset: req.query.sss,
        stud_highest_qualification: req.query.shq,
        stud_district: req.query.sdis
    };

    console.log(response);
    res.end(JSON.stringify(response));
});

var server = app.listen(8081, function () {
    console.log("Example app listening at http://localhost:8081");
});
