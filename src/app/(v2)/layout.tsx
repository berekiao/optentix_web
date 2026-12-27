import { ChatButton } from "@/components/chat-button";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatButton />
    </>
  );
}
