"use client";

import { Connection, ConnectionState } from "@apideck/unify/models/components";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [connection, setConnection] = useState<Connection | undefined>();

  const fetchConnection = async () => {
    setIsLoading(true);
    const consumerId = getConsumerId();

    const data = await fetch(`/api/connection?consumer_id=${consumerId}`).then(
      (res) => res.json()
    );

    setConnection(data as Connection);
    setIsLoading(false);
  };

  const handleConnect = () => {
    const consumerId = getConsumerId();

    window.location.href = `/api/connect?consumer_id=${consumerId}`;
  };

  const getConsumerId = () => {
    let consumerId = localStorage.getItem("consumerId");
    if (!consumerId) {
      const newConsumerId =
        "test_consumer_" + Math.random().toString(36).substring(2, 15);
      localStorage.setItem("consumerId", newConsumerId);
      consumerId = newConsumerId;
    }
    return consumerId;
  };

  const handleDisconnect = async () => {
    await fetch(`/api/connection?consumer_id=${getConsumerId()}`, {
      method: "DELETE",
    });

    fetchConnection();
  };

  useEffect(() => {
    fetchConnection();
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      {isLoading && <div>Loading...</div>}
      {!isLoading &&
        connection &&
        (connection.state === ConnectionState.Callable ? (
          <div>
            <div>Connected</div>
            <button
              className="bg-red-500 text-white p-2 rounded-md"
              onClick={handleDisconnect}
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            className="bg-green-500 text-white p-2 rounded-md"
            onClick={handleConnect}
          >
            Connect
          </button>
        ))}
    </div>
  );
}
