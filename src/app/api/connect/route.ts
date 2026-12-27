import apideck from "@/lib/apideck";
import { appUrl, serviceId, unifiedApi } from "@/lib/config";
import { errorMessage, getConsumerId } from "@/lib/consumer";
import { Consumer } from "@apideck/unify/models/components";
import { NotFoundResponse } from "@apideck/unify/models/errors";
import { NextResponse } from "next/server";

async function getConsumer(consumerId: string): Promise<Consumer> {
  try {
    const { getConsumerResponse } = await apideck.vault.consumers.get({
      consumerId,
    });

    return getConsumerResponse?.data as Consumer;
  } catch (error) {
    if (error instanceof NotFoundResponse) {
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

export async function GET() {
  const consumerId = await getConsumerId();

  try {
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
        authorizeUrl + `&redirect_uri=${encodeURIComponent(appUrl)}`
      );
    }

    return NextResponse.json(
      { error: "No authorize URL returned" },
      { status: 500 }
    );
  } catch (error) {
    return NextResponse.json({ error: errorMessage(error) }, { status: 500 });
  }
}
