import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body?.handle) {
      return Response.json({ success: false, error: true, message: "Handle is required.", result: null });
    }

    const client = await clientPromise;
    const db = client.db("bittree");
    const collection = db.collection("links");

    const existing = await collection.findOne({ handle: body.handle });
    if (existing) {
      return Response.json({ success: false, error: true, message: "This BitTree already exists!", result: null });
    }

    const result = await collection.insertOne(body);

    return Response.json({ success: true, error: false, message: "Your BitTree has been generated.", result });
  } catch (err) {
    console.error(err);
    return Response.json({ success: false, error: true, message: "Internal server error", result: null });
  }
}
