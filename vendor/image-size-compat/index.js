'use strict';

const fs = require('fs');
const upstream = require('./upstream');

const imageSizeImpl = upstream.imageSize || upstream.default;

function imageSize(input, callback) {
  const run = () => {
    const data = typeof input === 'string' ? fs.readFileSync(input) : input;
    return imageSizeImpl(data);
  };

  if (typeof callback === 'function') {
    try {
      callback(null, run());
    } catch (err) {
      callback(err);
    }
    return;
  }

  return run();
}

module.exports = imageSize;
module.exports.default = imageSize;
module.exports.imageSize = imageSize;
module.exports.disableTypes = upstream.disableTypes;
module.exports.types = upstream.types;
