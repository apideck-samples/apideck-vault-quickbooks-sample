import apideck from "@/lib/apideck";
import { appUrl, serviceId, unifiedApi } from "@/lib/config";
import { Consumer } from "@apideck/unify/models/components";
import { NextRequest, NextResponse } from "next/server";

async function getConsumer(consumerId: string): Promise<Consumer> {
  try {
    const { getConsumerResponse } = await apideck.vault.consumers.get({
      consumerId,
    });

    return getConsumerResponse?.data as Consumer;
  } catch (error: any) {
    if (error.status === 404) {
      const { createConsumerResponse } = await apideck.vault.consumers.create({
        consumer: {
          consumerId,
        },
      });

      return createConsumerResponse?.data as Consumer;
    }

    throw error;
  }
}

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
    const redirectUri = appUrl + "/?consumer_id=" + consumerId;
    const consumer = await getConsumer(consumerId);

    const { updateConnectionResponse } = await apideck.vault.connections.update(
      {
        consumerId: consumer.consumerId,
        serviceId,
        unifiedApi,
        connection: {
          enabled: true,
        },
      }
    );

    const authorizeUrl = updateConnectionResponse?.data?.authorizeUrl;

    if (authorizeUrl) {
      return NextResponse.redirect(
        authorizeUrl + `&redirect_uri=${redirectUri}`
      );
    }

    return NextResponse.json(
      { error: "No authorize URL returned" },
      { status: 500 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
