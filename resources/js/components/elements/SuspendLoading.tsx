function SuspendLoading() {
    return (
        <div className="absolute z-50 flex min-h-screen w-full items-center justify-center bg-black">
            <span className="animate-pulse text-6xl text-white">
                loading...
            </span>
        </div>
    );
}

export default SuspendLoading;
