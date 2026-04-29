const express = require('express');
const router = express.Router();
const redis = require('../redis')
const configs = require('../util/config')
const { getAsync } = require('../redis/index.js')

let visits = 0

/* GET index data. */
router.get('/', async (req, res) => {
  visits++

  res.send({
    ...configs,
    visits
  });
});

module.exports = router;
