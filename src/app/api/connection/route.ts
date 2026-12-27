import apideck from "@/lib/apideck";
import { serviceId, unifiedApi } from "@/lib/config";
import { errorMessage, getConsumerId } from "@/lib/consumer";
import { NextResponse } from "next/server";

export async function GET() {
  const consumerId = await getConsumerId();

  try {
    const { getConnectionResponse } = await apideck.vault.connections.get({
      consumerId,
      serviceId,
      unifiedApi,
    });

    return NextResponse.json(getConnectionResponse?.data);
  } catch (error) {
    return NextResponse.json({ error: errorMessage(error) }, { status: 500 });
  }
}

export async function DELETE() {
  const consumerId = await getConsumerId();

  try {
    await apideck.vault.connections.delete({
      consumerId,
      serviceId,
      unifiedApi,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: errorMessage(error) }, { status: 500 });
  }
}
