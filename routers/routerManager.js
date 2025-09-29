const studentRouter = require('./studentRouter');
const staffRouter = require('./staffRouter');
const classRouter = require('./classRouter');
const subjectRouter = require('./subjectRouter');
module.exports = function(app){
    app.use('/students', studentRouter);
    app.use('/staff', staffRouter);
    app.use('/class', classRouter);
    app.use('/subject', subjectRouter);
};