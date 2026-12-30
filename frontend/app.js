
const express = require("express");
const axios = require("axios");

const app = express();

app.get("/", async (req, res) => {
  try {
    const response = await axios.get("http://backend:5000");

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Docker Application</title>

        <style>
          body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #667eea, #764ba2);
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .container {
            background: white;
            width: 400px;
            padding: 35px;
            text-align: center;
            border-radius: 15px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.2);
          }

          h1 {
            color: #333;
          }

          p {
            color: #666;
            font-size: 16px;
          }

          .backend {
            background: #e8f5e9;
            color: #2e7d32;
            padding: 15px;
            border-radius: 8px;
            margin-top: 20px;
            font-weight: bold;
          }

          .status {
            color: green;
            font-weight: bold;
          }
        </style>
      </head>

      <body>
        <div class="container">

          <h1>🚀 Docker Application</h1>

          <p>Welcome to our containerized application!</p>

          <hr>

          <h3>Frontend Status</h3>
          <p class="status">● Frontend Running Successfully</p>

          <h3>Backend Response</h3>

          <div class="backend">
            ${response.data}
          </div>

          <p>Frontend and Backend Connected Successfully!</p>

        </div>
      </body>
      </html>
    `);

  } catch (err) {
    res.send(`
      <h1>Docker Application</h1>
      <h2 style="color:red;">Backend Not Reachable ❌</h2>
      <p>Please check your backend container.</p>
    `);
  }
});

app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});
