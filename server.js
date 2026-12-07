const http = require("http");

const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://nomozbekfayziyev23_db_user:FJsi0eMkRUVbP3B1@cluster0.hpvrkcw.mongodb.net/Reja?retryWrites=true&w=majority";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("Error on connection MongoDB");
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;
      console.log(client);
      const app = require("./app");
      const server = http.createServer(app);
      const PORT = 3000;
      server.listen(PORT, () => {
        console.log(
          `This server is running successfully on port: ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);
