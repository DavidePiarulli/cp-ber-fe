import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <Card>
      <div className="text-lg font-semibold">Demo Parking App</div>
      <div className="mt-2 text-sm text-gray-600">
        Use Login with seeded users:
        <div className="mt-2 font-mono text-xs">
          admin@centralparkberlin.demo / Password123! <br/>
          operator@centralparkberlin.demo / Password123! <br/>
          customer@centralparkberlin.demo / Password123!
        </div>
      </div>
    </Card>
  );
}