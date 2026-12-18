export function CapacityNotice() {
    return (
        <div role="note" className="bg-amber-400 text-stone-950">
            <div className="container mx-auto px-4 py-5 text-center md:py-7">
                <p className="text-2xl font-extrabold tracking-tight md:text-4xl">
                    Sorry, we’re at capacity
                </p>
                <p className="mt-1 text-base font-semibold md:mt-2 md:text-xl">
                    We are not taking on any new clients.
                </p>
            </div>
        </div>
    );
}
