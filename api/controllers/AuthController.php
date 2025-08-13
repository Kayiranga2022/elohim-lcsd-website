<?php

// This is a simplified AuthController for development purposes.
// It bypasses complex JWT logic to help you get started with the rest of your application.
// For production, you must use a secure authentication method like JWT.

// Set the response header to JSON format
header('Content-Type: application/json');

// Get the raw POST data
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Check if the data is valid
if (!isset($data['username']) || !isset($data['password'])) {
    http_response_code(400); // Bad Request
    echo json_encode(['error' => 'Username and password are required.']);
    exit;
}

$username = $data['username'];
$password = $data['password'];

// In a real application, you would query a database to verify credentials.
// For this example, we'll use a hard-coded username and password.
// **DO NOT use this method in a production environment.**
$valid_username = 'admin';
$valid_password = 'password123'; // In a real app, this would be a hashed password

if ($username === $valid_username && $password === $valid_password) {
    // If the credentials are valid, send a success response.
    // In a real application, you would generate and return a JWT token here.
    http_response_code(200); // OK
    echo json_encode([
        'message' => 'Login successful!',
        'user' => ['username' => $username]
    ]);
} else {
    // If credentials are not valid, send an unauthorized response.
    http_response_code(401); // Unauthorized
    echo json_encode(['error' => 'Invalid username or password.']);
}

