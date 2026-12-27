"use client";

import { Connection, ConnectionState } from "@apideck/unify/models/components";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [connection, setConnection] = useState<Connection | undefined>();

  const fetchConnection = async () => {
    setIsLoading(true);
    const data = await fetch("/api/connection").then((res) => res.json());

    setConnection(data as Connection);
    setIsLoading(false);
  };

  const handleConnect = () => {
    window.location.href = "/api/connect";
  };

  const handleDisconnect = async () => {
    await fetch("/api/connection", { method: "DELETE" });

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
