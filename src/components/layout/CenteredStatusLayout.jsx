export default function CenteredStatusLayout({ imageSrc, children }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="w-full max-w-3xl text-center">
        <img src={imageSrc} alt="" className="mx-auto w-full max-w-[900px] object-contain" />
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
