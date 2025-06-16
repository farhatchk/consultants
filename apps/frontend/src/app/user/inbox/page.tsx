"use client";

import { InboxProvider } from "@/contexts/InboxContext";
import { InboxPage } from "@/components/inboxPage/inboxPage";

function Page() {
  return (
    <InboxProvider>
      <InboxPage />
    </InboxProvider>
  );
}

export default Page;
