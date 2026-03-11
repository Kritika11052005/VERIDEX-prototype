import StageFooter from "@/components/layout/StageFooter";

export default function StageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative pb-24 min-h-[calc(100vh-140px)]">
      {children}
      <StageFooter />
    </div>
  );
}
