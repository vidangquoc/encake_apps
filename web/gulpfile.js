var gulp = require('gulp');
var concat = require('gulp-concat');
var os = require('os');
var replace = require('gulp-replace');

gulp.task('configure_production', function () {
  configure_app('production');
});

gulp.task('configure_development', function () {
  configure_app('development');
});

gulp.task('configure_remote_development', function () {
  configure_app('remote-development');
});

gulp.task('find_lan_ip_address', function () {
  console.log(find_lan_ip_address());
});

var configure_app = function (env) {

  if (env !== 'development' && env !== 'production' && env !== 'remote-development') {
    throw new Error("Invalid environment: " + env);
  }

  let host = 'localhost';
  let file_extention = env;
  if(env === 'remote-development'){
    host = find_lan_ip_address();
    file_extention = 'development';
  }

  gulp.src('./src/common/config/config.' + file_extention + '.js')
    .pipe(replace(/\{host\}/g, host))
    .pipe(concat('config.js'))
    .pipe(gulp.dest('./src/common/config/'));
};

var find_lan_ip_address = function () {

  var lan_address = '';

  var interfaces = os.networkInterfaces();
  for (var k in interfaces) {
    for (var k2 in interfaces[k]) {
      var address = interfaces[k][k2];
      if (address.family === 'IPv4' && !address.internal && /^192\.168\.(0|1)/.test(address.address)) {
        lan_address = address.address;
      }
    }
  }
  return lan_address;
}