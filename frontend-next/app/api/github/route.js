
// GET handles requests made to /api/github
export async function GET() {

  // Read the GitHub token from our private .env.local file
  const token = process.env.GITHUB_TOKEN;

  // Check whether the token exists
  if (!token) {
    // If the token is missing, return an error with status code 500
    return Response.json(
      { error: "GitHub token not found" },
      { status: 500 }
    );
  }

  // Send a request to GitHub's GraphQL API
  const response = await fetch("https://api.github.com/graphql", {

    // POST sends data to the API
    method: "POST",

    // Headers provide information needed for the request
    headers: {
      // Prove our identity using the GitHub token
      Authorization: `Bearer ${token}`,

      // Tell GitHub that we are sending JSON data
      "Content-Type": "application/json",
    },

    // Send a GraphQL query asking for the authenticated user's username
    body: JSON.stringify({
      query: `
        query {
          viewer {
            login
          }
        }
      `,
    }),

    // Prevent Next.js from reusing a cached response
    cache: "no-store",
  });

  // Convert GitHub's JSON response into a JavaScript object
  const result = await response.json();

  // Check whether GitHub returned an error
  if (!response.ok || result.errors) {
    return Response.json(
      { error: "GitHub authentication or query failed" },
      { status: response.status || 500 }
    );
  }

  // Return a successful response containing the username
  return Response.json({
    message: "GitHub connection successful!",
    username: result.data.viewer.login,
  });
}
