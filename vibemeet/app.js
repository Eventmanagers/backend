var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var eventsRouter = require('./routes/events');
var memoriesRouter = require('./routes/memories');
var registrationRouter = require('./routes/registration');
var teamRouter = require('./routes/team');
var userRouter = require('./routes/user');
var contactRouter = require('./routes/contact');

var app = express();
var frontendOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';
var mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vibemeet';

function isAllowedOrigin(origin) {
  if (!origin) {
    return true;
  }

  if (origin === frontendOrigin) {
    return true;
  }

  return /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
}

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(function(req, res, next) {
  var origin = req.headers.origin;

  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin || frontendOrigin);
  }

  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

mongoose.connect(mongoUri)
  .then(function() {
    console.log('Connected to MongoDB at ' + mongoUri);
  })
  .catch(function(error) {
    console.error('MongoDB connection error:', error.message);
  });

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api/events', eventsRouter);
app.use('/api/memories', memoriesRouter);
app.use('/api/registrations', registrationRouter);
app.use('/api/teams', teamRouter);
app.use('/api/user', userRouter);
app.use('/api/contact', contactRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
