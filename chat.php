<?php
header("Content-Type: application/json");

// Your Gemini API Key
$apiKey = "AIzaSyD9Hv5B9QBBYhWpv9gl5ZfAcUYl8G0zjn0";

// Get user message from frontend
$input = json_decode(file_get_contents("php://input"), true);
$userMessage = $input["message"] ?? "";

// Gemini API Endpoint
$url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=$apiKey";

// Request body
$data = [
    "contents" => [[
        "parts" => [["text" => $userMessage]]
    ]]
];

// cURL request
$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Content-Type: application/json"]);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

$response = curl_exec($ch);
curl_close($ch);

$result = json_decode($response, true);

// Extract text safely
$botReply = $result["candidates"][0]["content"]["parts"][0]["text"] ?? "⚠️ Sorry, I couldn’t get a reply.";

// Send back JSON
echo json_encode(["response" => $botReply]);
