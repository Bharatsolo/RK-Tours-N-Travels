export default function Loading() {
    return (
        <div className="fixed inset-0 bg-cream z-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <p className="text-primary font-bold animate-pulse">Loading amazing experiences...</p>
            </div>
        </div>
    );
}
