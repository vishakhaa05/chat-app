import React, { useEffect } from "react";
import ChatTopbar from "./ChatTopbar";
import MessageList from "./MessageList";
import ChatBottamBar from "./ChatBottomBar";
import { useSelectedUser } from "@/store/useSelectedUser";

const MessageContainer = () => {
  const { setSelectedUser } = useSelectedUser();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedUser(null);
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [setSelectedUser]);

  return (
    <div className="flex flex-col justify-between w-full h-full">
      <ChatTopbar />
      <div className="w-full h-full overflow-x-hidden flex flex-col">
        <MessageList />
        <ChatBottamBar />
      </div>
    </div>
  );
};

export default MessageContainer;
