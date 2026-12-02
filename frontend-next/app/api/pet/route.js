export async function GET() {
  return Response.json({
    name: "Buddy",
    level: 1,
    xp: 30,
    streak: 0
  });
}