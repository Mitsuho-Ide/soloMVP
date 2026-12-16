const pg = require("pg");
const knex = require("knex");
const knexConfig = require("./knexfile");

pg.types.setTypeParser(1082, (val) => val);
pg.types.setTypeParser(1114, (val) => val);

module.exports = knex(knexConfig[process.env.NODE_ENV || "development"]);
