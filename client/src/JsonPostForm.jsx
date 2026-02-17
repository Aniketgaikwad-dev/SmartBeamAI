import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Alert,
  Paper
} from "@mui/material";
import axios from "axios";
import { v4 as uuid } from "uuid";


export default function JsonPostForm() {
  const [jsonInput, setJsonInput] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    try {
      // Validate JSON
      const parsedJson = JSON.parse(jsonInput);
      const payload = {
          pump_id: `PUMP_${uuid()}`,
          timestamp: new Date().toISOString(),
          payload:{...parsedJson}
      }
      const tokenResponse = await axios.post(
            "http://localhost:8000/api/token/",
            {
              username: "andy",
              password: "andy@2025"
            }
          );

          const { access: token } = tokenResponse.data;

          const response = await axios.post(
            "http://localhost:8000/api/v1/pumps/readings/",
            payload,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
              }
            }
          );

      

      setSuccess("Data posted successfully!");
      console.log(response.data);
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError("Invalid JSON format.");
      } else {
        setError("Something went wrong while posting data.");
      }
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f4f6f8"
    >
      <Paper elevation={3} sx={{ p: 4, width: 500 }}>
        <Typography variant="h5" gutterBottom>
          JSON Post Form
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}
        {success && <Alert severity="success">{success}</Alert>}

        <TextField
          label="JSON Data"
          multiline
          rows={8}
          fullWidth
          margin="normal"
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder='{
  "name": "John",
  "age": 25
}'
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleSubmit}
        >
          POST
        </Button>
      </Paper>
    </Box>
  );
}
