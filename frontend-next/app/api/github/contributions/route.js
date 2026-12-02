
export async function GET() {
  try {
    // Get the private GitHub token.
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      return Response.json(
        { error: "GitHub token not found" },
        { status: 500 }
      );
    }

    // Request contribution data from GitHub.
    const response = await fetch(
      "https://api.github.com/graphql",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: `
            query {
              viewer {
                contributionsCollection {
                  contributionCalendar {
                    totalContributions
                    weeks {
                      contributionDays {
                        date
                        contributionCount
                      }
                    }
                  }
                }
              }
            }
          `,
        }),
        cache: "no-store",
      }
    );

    // Convert GitHub's response into JSON.
    const result = await response.json();

    // Check whether GitHub returned an error.
    if (!response.ok || result.errors) {
      return Response.json(
        { error: "GitHub could not provide contribution data" },
        { status: 502 }
      );
    }

    // Safely extract the contribution calendar.
    const calendar =
      result.data?.viewer?.contributionsCollection
        ?.contributionCalendar;

    // Check whether the calendar data exists.
    if (!calendar || !Array.isArray(calendar.weeks)) {
      return Response.json(
        { error: "Invalid contribution data received from GitHub" },
        { status: 502 }
      );
    }

    // Combine all contribution days into one array.
    const days = calendar.weeks.flatMap(
      (week) => week.contributionDays
    );

    // Get today's date in the India timezone.
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    // Start checking from the latest day.
    let index = days.length - 1;

    // If today has no contributions, start from yesterday.
    if (
      days[index]?.date === today &&
      days[index]?.contributionCount === 0
    ) {
      index--;
    }

    // Calculate consecutive active contribution days.
    let currentStreak = 0;

    while (
      index >= 0 &&
      days[index]?.contributionCount > 0
    ) {
      currentStreak++;
      index--;
    }

    // Send the data to the frontend.
    return Response.json({
      totalContributions: calendar.totalContributions,
      currentStreak,
      weeks: calendar.weeks,
    });

  } catch (error) {
    // Handle network errors and unexpected failures.
    console.error("GitHub contribution API error:", error);

    return Response.json(
      { error: "Unable to retrieve GitHub contributions" },
      { status: 500 }
    );
  }
}
