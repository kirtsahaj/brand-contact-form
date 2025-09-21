const fetch = require('node-fetch');

exports.handler = async function(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const FIREBASE_URL = process.env.FIREBASE_URL;
  if (!FIREBASE_URL) {
    return { statusCode: 500, body: 'Firebase URL not configured.' };
  }

  try {
    const data = JSON.parse(event.body);
    const submission = {
      data: data,
      timestamp: new Date().toISOString()
    };

    await fetch(`${FIREBASE_URL}/submissions.json`, {
      method: 'POST',
      body: JSON.stringify(submission)
    });

    return { statusCode: 200, body: JSON.stringify({ message: "Success" }) };
  } catch (error) {
    console.error('Error:', error);
    return { statusCode: 500, body: 'Error processing submission.' };
  }
};