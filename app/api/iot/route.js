
import sample from "@/public/data/sample_iot.json";

export async function GET() {
  return Response.json(sample);
}
