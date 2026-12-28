/**
 * Dispatches Contact, Volunteer, or Event RSVP form submissions to /api/send-email
 * (Vercel Serverless Function backed by Resend -> office@iotnetworkhub.org).
 */
export async function sendHubEmail(payload) {
  const response = await fetch('/api/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    // non-JSON response
  }

  if (!response.ok || !data.ok) {
    throw new Error(
      data.error ||
        'Unable to send your message right now. Please email office@iotnetworkhub.org directly.'
    );
  }

  return data;
}
