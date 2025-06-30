import apideck from "@/lib/apideck";
import { serviceId, unifiedApi } from "@/lib/config";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const consumerId = searchParams.get("consumer_id");

  if (!consumerId) {
    return NextResponse.json(
      { error: "Consumer ID is required" },
      { status: 400 }
    );
  }

  try {
    const { getConnectionResponse } = await apideck.vault.connections.get({
      consumerId,
      serviceId,
      unifiedApi,
    });

    return NextResponse.json(getConnectionResponse?.data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const consumerId = searchParams.get("consumer_id");

  if (!consumerId) {
    return NextResponse.json(
      { error: "Consumer ID is required" },
      { status: 400 }
    );
  }

  try {
    await apideck.vault.connections.delete({
      consumerId,
      serviceId,
      unifiedApi,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
