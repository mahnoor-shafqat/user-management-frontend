const { DataSource } = require("typeorm");

const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",   
  password: "yourpassword",
  database: "userdb",    
  synchronize: true,
  entities: [require("./entity/User")],
});

module.exports = { AppDataSource };

